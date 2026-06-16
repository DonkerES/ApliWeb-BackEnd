import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 1. Habilitar CORS (Crucial para que React se conecte sin bloqueos de seguridad)
  app.enableCors();

  // 2. Configurar la documentación con Swagger
  const config = new DocumentBuilder()
    .setTitle('Sistema de Inventario de Laboratorio - Unicauca')
    .setDescription('API REST para la gestión de usuarios, equipos, préstamos y solicitudes.')
    .setVersion('1.0')
    .addBearerAuth() // Permite probar los endpoints protegidos con JWT desde la web de Swagger
    .build();
    
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document); // La documentación estará en esta ruta

  await app.listen(3000);
}
bootstrap();