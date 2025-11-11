import { Controller, Get,Post,Delete, Inject, Put, Body, Param, NotFoundException } from '@nestjs/common';
import { ProfesorGetAll } from '../../application/ProfesorGetAll/ProfesorGetAll';
import { ProfesorGetOneById,  } from '../../application/ProfesorGetOneById/ProfesorGetOneById';
import { ProfesorEdit } from '../../application/ProfesorEdit/ProfesorEdit';
import { ProfesorDelete } from '../../application/ProfesorDelete/ProfesorDelete';
import { Create, Edit, FindOneParams } from './Validators';

import { ProfesorErrorValue } from '../../domain/ProfesorErrorValue';
import { ProfesorCreate } from '../../application/ProfesorCreate/ProfesorCreate';

@Controller('Profesor')
export class ProfesorController {

    constructor(
        @Inject("ProfesorGetAll") private readonly ProfesorGetAll: ProfesorGetAll,
        @Inject("ProfesorGetOneById") private readonly ProfesorGetOneById: ProfesorGetOneById,
        @Inject("ProfesorCreate") private readonly ProfesorCreate: ProfesorCreate,
        @Inject("ProfesorEdit") private readonly ProfesorEdit: ProfesorEdit,
        @Inject("ProfesorDelete") private readonly ProfesorDelete: ProfesorDelete,
    ) { }

    @Get()
    async getAll(){
    return (await this.ProfesorGetAll.run()).map((p)=>p.toPlainObject());
    }

    @Get(':idProfesor')
    async getOneById(@Param() Params:FindOneParams){
        try{
            return (await this.ProfesorGetOneById.run(Params.idProfesor)).toPlainObject();
        }catch(error){
            if(error instanceof ProfesorErrorValue){
                throw new NotFoundException();
            }
            throw error;
        }
    }

    @Post()
    async create(@Body() body:Create){
        return await this.ProfesorCreate.run(
            body.idProfesor,
            body.nameProfesor,
            body.emailProfesor,
            body.directionProfesor,
            body.telefonoProfesor,
        )
    }

    @Put(':idProfesor')
    async edit(@Param() Params:FindOneParams,@Body() body:Edit){
        return await this.ProfesorEdit.run(
            Params.idProfesor,
            body.nameProfesor,
            body.emailProfesor,
            body.directionProfesor,
            body.telefonoProfesor,
        )
    }
    @Delete(':idProfesor')
    async delete(@Param() Params:FindOneParams){
        return await this.ProfesorDelete.run(
            Params.idProfesor
        )
    }

}
