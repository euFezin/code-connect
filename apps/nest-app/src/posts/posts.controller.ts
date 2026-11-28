import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { CurrentUser } from '../auth/current-user.decorator.js';
import type { AuthenticatedUser } from '../auth/current-user.decorator.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { OptionalJwtAuthGuard } from '../auth/optional-jwt-auth.guard.js';
import { CreateCommentDto } from './dto/create-comment.dto.js';
import { CreatePostDto } from './dto/create-post.dto.js';
import { PostsQueryDto } from './dto/posts-query.dto.js';
import {
  CommentResponseDto,
  PostResponseDto,
} from './dto/post-response.dto.js';
import { PostsService } from './posts.service.js';

@ApiTags('Feed')
@Controller('posts')
export class PostsController {
  constructor(private readonly posts: PostsService) {}

  @Get()
  @UseGuards(OptionalJwtAuthGuard)
  @ApiOperation({ summary: 'Lista e pesquisa posts publicamente' })
  @ApiOkResponse({ type: PostResponseDto, isArray: true })
  findAll(
    @Query() query: PostsQueryDto,
    @CurrentUser() viewer?: AuthenticatedUser,
  ): Promise<PostResponseDto[]> {
    return this.posts.findAll(query, viewer);
  }

  @Get('mine')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Lista posts do usuário autenticado' })
  @ApiOkResponse({ type: PostResponseDto, isArray: true })
  @ApiUnauthorizedResponse({ description: 'É necessário entrar para ver o perfil' })
  findMine(@CurrentUser() user: AuthenticatedUser): Promise<PostResponseDto[]> {
    return this.posts.findByAuthor(user.userId);
  }

  @Get(':id')
  @UseGuards(OptionalJwtAuthGuard)
  @ApiOkResponse({ type: PostResponseDto, description: 'Post com comentários' })
  findOne(
    @Param('id') id: string,
    @CurrentUser() viewer?: AuthenticatedUser,
  ): Promise<PostResponseDto> {
    return this.posts.findOne(id, viewer);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiCreatedResponse({ type: PostResponseDto })
  @ApiUnauthorizedResponse({ description: 'É necessário entrar para publicar' })
  create(
    @Body() body: CreatePostDto,
    @CurrentUser() author: AuthenticatedUser,
  ): Promise<PostResponseDto> {
    return this.posts.create(body, author);
  }

  @Post(':id/likes')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiNoContentResponse({ description: 'Post curtido; operação idempotente' })
  @ApiUnauthorizedResponse({ description: 'É necessário entrar para curtir' })
  async like(
    @Param('id') id: string,
    @CurrentUser() user: AuthenticatedUser,
  ): Promise<void> {
    await this.posts.like(id, user);
  }

  @Delete(':id/likes')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiNoContentResponse({
    description: 'Curtida removida; operação idempotente',
  })
  async unlike(
    @Param('id') id: string,
    @CurrentUser() user: AuthenticatedUser,
  ): Promise<void> {
    await this.posts.unlike(id, user);
  }

  @Post(':id/comments')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiCreatedResponse({ type: CommentResponseDto })
  @ApiUnauthorizedResponse({ description: 'É necessário entrar para comentar' })
  comment(
    @Param('id') id: string,
    @Body() body: CreateCommentDto,
    @CurrentUser() author: AuthenticatedUser,
  ): Promise<CommentResponseDto> {
    return this.posts.addComment(id, body, author);
  }
}
