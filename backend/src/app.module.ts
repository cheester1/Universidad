import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { CursoModule } from './lib/Curso/infraestructure/nest.js/curso.module';
import { ProfesorModule } from './lib/Profesor/infraestructure/nest.js/profesor.module';
import { TypeOrmProfesorEntity } from './lib/Profesor/infraestructure/TypeOrm/TypeOrmProfesorEntity';
import { TypeOrmCursoEntity } from './lib/Curso/infraestructure/TypeOrm/TypeOrmCursoEntity';
import { EstudianteModule } from './lib/Estudiante/infraestructure/nestjs/estudiante.module';
import { TypeOrmEstudianteEntity } from './lib/Estudiante/infraestructure/TypeOrm/TypeOrmEstudianteEntity';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: "postgresql://postgres.drbwmphlrpqpeoosorta:familiaPOMA1@@aws-1-us-east-1.pooler.supabase.com:6543/postgres?pgbouncer=true",

      entities: [TypeOrmProfesorEntity,TypeOrmCursoEntity,TypeOrmEstudianteEntity],
      synchronize: true,
    }),
    ProfesorModule,CursoModule,EstudianteModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
