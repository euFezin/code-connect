import { ValidationPipe } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AuthModule } from '../src/auth/auth.module.js';
import { UsersModule } from '../src/users/users.module.js';
import { PostsModule } from '../src/posts/posts.module.js';

describe('User authentication (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        UsersModule,
        AuthModule,
        PostsModule,
      ],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
  });

  afterEach(async () => app.close());

  it('registers, logs in, and returns the authenticated user without their password', async () => {
    const registration = await request(app.getHttpServer())
      .post('/users')
      .send({
        name: 'Ada Lovelace',
        email: 'Ada@example.com',
        password: 'secure-password-123',
      })
      .expect(201);

    expect(registration.body).toMatchObject({
      name: 'Ada Lovelace',
      email: 'ada@example.com',
    });
    expect(registration.body.password).toBeUndefined();
    expect(registration.body.passwordHash).toBeUndefined();

    const login = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'ada@example.com', password: 'secure-password-123' })
      .expect(200);

    expect(login.body).toMatchObject({ tokenType: 'Bearer', expiresIn: 3600 });
    expect(login.body.accessToken).toEqual(expect.any(String));

    const currentUser = await request(app.getHttpServer())
      .get('/users/me')
      .auth(login.body.accessToken, { type: 'bearer' })
      .expect(200);

    expect(currentUser.body).toEqual(registration.body);
    expect(currentUser.body.passwordHash).toBeUndefined();
  });

  it('rejects duplicate emails and unauthenticated current-user requests', async () => {
    const account = {
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      password: 'secure-password-123',
    };
    await request(app.getHttpServer()).post('/users').send(account).expect(201);
    await request(app.getHttpServer()).post('/users').send(account).expect(409);
    await request(app.getHttpServer()).get('/users/me').expect(401);
  });

  it('requires authentication to publish and lists a user’s post on their profile', async () => {
    await request(app.getHttpServer())
      .post('/posts')
      .send({ title: 'Post sem login', content: 'Deve ser bloqueado' })
      .expect(401);
    await request(app.getHttpServer()).get('/posts/mine').expect(401);

    const account = {
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      password: 'secure-password-123',
    };
    await request(app.getHttpServer()).post('/users').send(account).expect(201);
    const login = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: account.email, password: account.password })
      .expect(200);
    const authorization = `Bearer ${login.body.accessToken}`;

    const published = await request(app.getHttpServer())
      .post('/posts')
      .set('Authorization', authorization)
      .send({
        title: 'Projeto da Ada',
        content: 'Publicação protegida',
        tags: ['React'],
        thumbnailData: 'data:image/png;base64,iVBORw0KGgo=',
      })
      .expect(201);

    expect(published.body).toMatchObject({
      title: 'Projeto da Ada',
      thumbnailUrl: 'data:image/png;base64,iVBORw0KGgo=',
      authorName: 'Ada Lovelace',
    });

    const profile = await request(app.getHttpServer())
      .get('/posts/mine')
      .set('Authorization', authorization)
      .expect(200);
    expect(profile.body).toEqual([expect.objectContaining({ id: published.body.id })]);
  });
});
