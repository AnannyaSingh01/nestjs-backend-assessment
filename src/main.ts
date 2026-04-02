import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable global validation pipe for DTO validation
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // Drop extraneous properties
    forbidNonWhitelisted: true, // Throw errors on passing unknown properties
  }));

  const config = new DocumentBuilder()
    .setTitle('NestJS Backend Assessment')
    .setDescription('The API description for the CRUD tasks assessment')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  app.enableCors(); // Enable CORS for client applications
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
