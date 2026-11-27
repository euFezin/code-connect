import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiBadRequestResponse,
  ApiOkResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { CurrentUser } from '../auth/current-user.decorator.js';
import type { AuthenticatedUser } from '../auth/current-user.decorator.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { RegisterUserDto } from './dto/register-user.dto.js';
import { UserResponseDto } from './dto/user-response.dto.js';
import { UsersService } from './users.service.js';

@ApiTags('Usuários')
@Controller('users')
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Post()
  @ApiCreatedResponse({ type: UserResponseDto, description: 'Usuário criado' })
  @ApiBadRequestResponse({ description: 'Dados de cadastro inválidos' })
  @ApiConflictResponse({ description: 'Já existe uma conta com este email' })
  register(@Body() body: RegisterUserDto): Promise<UserResponseDto> {
    return this.users.create(body);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOkResponse({
    type: UserResponseDto,
    description: 'Dados do usuário autenticado',
  })
  @ApiUnauthorizedResponse({ description: 'JWT ausente, inválido ou expirado' })
  me(@CurrentUser() user: AuthenticatedUser): UserResponseDto {
    return this.users.findById(user.userId);
  }
}
