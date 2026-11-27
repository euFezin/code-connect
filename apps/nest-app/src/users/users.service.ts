import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { hash } from 'bcryptjs';
import { randomUUID } from 'node:crypto';
import { RegisterUserDto } from './dto/register-user.dto.js';
import { UserResponseDto } from './dto/user-response.dto.js';

export type StoredUser = UserResponseDto & { passwordHash: string };

@Injectable()
export class UsersService {
  private readonly users: StoredUser[] = [];

  async create(input: RegisterUserDto): Promise<UserResponseDto> {
    if (Buffer.byteLength(input.password, 'utf8') > 72) {
      throw new BadRequestException('Password must not exceed 72 UTF-8 bytes');
    }
    if (this.users.some((user) => user.email === input.email)) {
      throw new ConflictException('An account with this email already exists');
    }

    const user: StoredUser = {
      id: randomUUID(),
      name: input.name.trim(),
      email: input.email,
      passwordHash: await hash(input.password, 12),
    };
    if (this.users.some((existing) => existing.email === input.email)) {
      throw new ConflictException('An account with this email already exists');
    }
    this.users.push(user);
    return this.toResponse(user);
  }

  findByEmail(email: string): StoredUser | undefined {
    return this.users.find((user) => user.email === email.trim().toLowerCase());
  }

  findById(id: string): UserResponseDto {
    const user = this.users.find((candidate) => candidate.id === id);
    if (!user) throw new NotFoundException('User not found');
    return this.toResponse(user);
  }

  private toResponse(user: StoredUser): UserResponseDto {
    return { id: user.id, name: user.name, email: user.email };
  }
}
