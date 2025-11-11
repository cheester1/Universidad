import { Controller, Get,Post,Delete, Inject, Put, Body, Param, NotFoundException } from '@nestjs/common';
import { CursoGetAll } from '../../application/CursoGetAll/CursoGetAll';
import { CursoGetOneById } from '../../application/CursoGetOneById/CursoGetOneById';
import { CursoCreate } from '../../application/CursoCreate/CursoCreate';
import { CursoEdit } from '../../application/CursoEdit/CursoEdit';
import { CursoDelete } from '../../application/CursoDelete/CursoDelete';
import { Create, Edit, FindOneParams } from './Validators';

import { CursoErrorValue } from '../../domain/CursoErrorValue';

@Controller('Curso')
export class CursoController {

    constructor(
        @Inject("CursoGetAll") private readonly CursoGetAll: CursoGetAll,
        @Inject("CursoGetOneById") private readonly CursoGetOneById: CursoGetOneById,
        @Inject("CursoCreate") private readonly CursoCreate: CursoCreate,
        @Inject("CursoEdit") private readonly CursoEdit: CursoEdit,
        @Inject("CursoDelete") private readonly CursoDelete: CursoDelete,
    ) { }

    @Get()
    async getAll(){
    return (await this.CursoGetAll.run()).map((u)=>u.toPlainObject());
    }

    @Get(':idCurso')
    async getOneById(@Param() Params:FindOneParams){
        try{
            return (await this.CursoGetOneById.run(Params.idCurso)).toPlainObject();
        }catch(error){
            if(error instanceof CursoErrorValue){
                throw new NotFoundException();
            }
            throw error;
        }
    }

    @Post()
    async create(@Body() body:Create){
        return await this.CursoCreate.run(
            body.idCurso,
            body.nameCurso
        )
    }

    @Put(':idCurso')
    async edit(@Param() Params:FindOneParams,@Body() body:Edit){
        return await this.CursoEdit.run(
            Params.idCurso,
            body.nameCurso
        )
    }
    @Delete(':idCurso')
    async delete(@Param() Params:FindOneParams){
        return await this.CursoDelete.run(
            Params.idCurso
        )
    }

}
