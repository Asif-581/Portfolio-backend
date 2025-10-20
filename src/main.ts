import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // strips extra properties
    forbidNonWhitelisted: true, // throws error on extra properties
  }));
  await app.listen(3000);
}
bootstrap();
