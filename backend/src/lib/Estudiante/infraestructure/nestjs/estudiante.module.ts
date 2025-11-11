import { Module } from '@nestjs/common';
import { TypeOrmEstudianteRepository } from '../TypeOrm/TypeOrmEstudianteRepository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TypeOrmEstudianteEntity } from '../TypeOrm/TypeOrmEstudianteEntity';
import { EstudianteController } from './estudiante.controller';
import { GetAllEstudiante} from '../../aplication/GetAllEstudiante/GetAllEstudiante';
import { GetOneByIdEstudiante } from '../../aplication/GetOneByIdEstudiante/GetOneByIdEstudiante';
import { AddEstudiante } from '../../aplication/AddEstudiante/AddEstudiante';
import { EditEstudiante } from '../../aplication/EditEstudiante/EditEstudiante';
import { DeleteEstudiante } from '../../aplication/DeleteEstudiante/DeleteEstudiante';

@Module({
  imports:[TypeOrmModule.forFeature([TypeOrmEstudianteEntity])],
  controllers: [EstudianteController],
  providers:[
    {
      provide:'EstudianteRepository',
      useClass:TypeOrmEstudianteRepository
    },
    {
      provide:'GetAllEstudiante',
      useFactory:(repository:TypeOrmEstudianteRepository)=>new GetAllEstudiante(repository),
      inject:['EstudianteRepository']
    },
    {
      provide:'GetOneByIdEstudiante',
      useFactory:(repository:TypeOrmEstudianteRepository)=>new GetOneByIdEstudiante(repository),
      inject:['EstudianteRepository']
    },
    {
      provide:'AddEstudiante',
      useFactory:(repository:TypeOrmEstudianteRepository)=>new AddEstudiante(repository),
      inject:['EstudianteRepository']
    },
    {
      provide:'EditEstudiante',
      useFactory:(repository:TypeOrmEstudianteRepository)=>new EditEstudiante(repository),
      inject:['EstudianteRepository']
    },
    {
      provide:'DeleteEstudiante',
      useFactory:(repository:TypeOrmEstudianteRepository)=>new DeleteEstudiante(repository),
      inject:['EstudianteRepository']
    },
  ]
})
export class EstudianteModule {}
