import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TypeOrmProfesorEntity } from '../TypeOrm/TypeOrmProfesorEntity';
import { ProfesorController } from './profesor.controller';
import { TypeOrmProfesorRepository } from '../TypeOrm/TypeOrmProfesorRepository';
import { ProfesorGetAll } from '../../application/ProfesorGetAll/ProfesorGetAll';
import { ProfesorGetOneById } from '../../application/ProfesorGetOneById/ProfesorGetOneById';
import { ProfesorCreate } from '../../application/ProfesorCreate/ProfesorCreate';
import { ProfesorEdit } from '../../application/ProfesorEdit/ProfesorEdit';
import { ProfesorDelete } from '../../application/ProfesorDelete/ProfesorDelete';

@Module({
  imports:[TypeOrmModule.forFeature([TypeOrmProfesorEntity])],
  controllers: [ProfesorController],
  providers:[
    {
      provide:'ProfesorRepository',
      useClass:TypeOrmProfesorRepository
    },
    {
      provide:'ProfesorGetAll',
      useFactory:(repository:TypeOrmProfesorRepository)=>new ProfesorGetAll(repository),
      inject:['ProfesorRepository']
    },
    {
      provide:'ProfesorGetOneById',
      useFactory:(repository:TypeOrmProfesorRepository)=>new ProfesorGetOneById(repository),
      inject:['ProfesorRepository']
    },
    {
      provide:'ProfesorCreate',
      useFactory:(repository:TypeOrmProfesorRepository)=>new ProfesorCreate(repository),
      inject:['ProfesorRepository']
    },
    {
      provide:'ProfesorEdit',
      useFactory:(repository:TypeOrmProfesorRepository)=>new ProfesorEdit(repository),
      inject:['ProfesorRepository']
    },
    {
      provide:'ProfesorDelete',
      useFactory:(repository:TypeOrmProfesorRepository)=>new ProfesorDelete(repository),
      inject:['ProfesorRepository']
    },
  ]
})
export class ProfesorModule {}