import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Validação global de DTOs
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

  // Configuração do Swagger
  const config = new DocumentBuilder()
    .setTitle('DNC Hotel API')
    .setDescription('API completa para gerenciamento de hotéis e reservas')
    .setVersion('1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Insira o token JWT gerado pelo login',
      },
      'JWT-auth',
     )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
  console.log('Servidor rodando em: http://localhost:3000' );
  console.log('Documentação Swagger: http://localhost:3000/api' );
}
bootstrap();
