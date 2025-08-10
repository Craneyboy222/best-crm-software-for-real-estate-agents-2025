import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { INestApplication } from '@nestjs/common';

export function setupSwagger(app: INestApplication): void {
  const options = new DocumentBuilder()
    .setTitle('Enterprise Application API')
    .setDescription('API documentation for the Enterprise Application')
    .setVersion('1.0')
    .addTag('users')
    .addTag('communications')
    .addTag('pricing')
    .addTag('transactions')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, options);
  SwaggerModule.setup('api/docs', app, document);
}