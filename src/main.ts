import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable global validation pipe for DTO validation
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // Drop extraneous properties
    forbidNonWhitelisted: true, // Throw errors on passing unknown properties
  }));
  
  app.enableCors(); // Enable CORS for client applications
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
