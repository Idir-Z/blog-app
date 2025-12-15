import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common/pipes/validation.pipe';

async function bootstrap() {
  console.log('db url: ',process.env.MONGO_URI);

  const app = await NestFactory.create(AppModule, {
    cors: true,
  });
  await app.listen(process.env.PORT ?? 3000);
  app.enableCors();
  app.useGlobalPipes(new ValidationPipe());
}

bootstrap();
