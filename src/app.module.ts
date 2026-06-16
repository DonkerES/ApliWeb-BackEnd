import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EquiposModule } from './equipos/equipos.module';
import { PrestamosModule } from './prestamos/prestamos.module';
import { SolicitudesModule } from './solicitudes/solicitudes.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';

//conexion la de DB
@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'laboratorio_db',
      autoLoadEntities: true,
      synchronize: false, 
    }),
    UsersModule,
    EquiposModule,
    PrestamosModule,
    SolicitudesModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}