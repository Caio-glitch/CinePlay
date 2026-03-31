import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Prefixo para todas as rotas (ex: cine-play.vercel.app/api/movies)
  app.setGlobalPrefix('api');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Configuração de CORS otimizada para Deploy
  app.enableCors({
    origin: [
      'http://localhost:4200'
    ],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    credentials: true,
  });

  // A Vercel injeta a porta automaticamente via variável de ambiente
  const port = process.env.PORT ?? 3000;
  
  await app.listen(port);
  console.log(`🚀 CinePlay API rodando na porta: ${port}`);
}

bootstrap();