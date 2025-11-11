import { Body, Controller, Delete, Get, Inject, NotFoundException, Param, Post, Put } from '@nestjs/common';
import { Create, Edit, FindOneParams } from './Validators';
import { GetAllEstudiante } from '../../aplication/GetAllEstudiante/GetAllEstudiante';
import { GetOneByIdEstudiante } from '../../aplication/GetOneByIdEstudiante/GetOneByIdEstudiante';
import { AddEstudiante } from '../../aplication/AddEstudiante/AddEstudiante';
import { EditEstudiante } from '../../aplication/EditEstudiante/EditEstudiante';
import { DeleteEstudiante } from '../../aplication/DeleteEstudiante/DeleteEstudiante';
import { EstudianteErrorValue } from '../../domain/EstudianteErrorValue';


@Controller('estudiante')
export class EstudianteController {
    
    constructor(
        @Inject('GetAllEstudiante') private readonly estudianteGetAll:GetAllEstudiante,
        @Inject('GetOneByIdEstudiante') private readonly estudianteGetOneById:GetOneByIdEstudiante,
        @Inject('AddEstudiante') private readonly estudianteCreate:AddEstudiante,
        @Inject('EditEstudiante') private readonly estudianteEdit:EditEstudiante,
        @Inject('DeleteEstudiante') private readonly estudianteDelete:DeleteEstudiante,
    ){}

    @Get()
    async getAll(){
        return (await this.estudianteGetAll.run()).map((u)=>u.toPlainObject());
    }
    
    @Get(':id')
    async getOneById(@Param()params:FindOneParams ){
        try{
            return(await this.estudianteGetOneById.run(params.idEstudiante)).toPlainObject();
        }catch(error){
            if(error instanceof EstudianteErrorValue){
                throw new NotFoundException();
            }
            throw error;
        }
    }

    @Post()
    async create(@Body() body:Create){
        return await this.estudianteCreate.run(
            body.idEstudiante,
            body.nameEstudiante,
            body.correoEstudiante,
            body.direccionEstudiante,
            body.telefonoEstudiante,    

        );
    }

    @Put(':id')
    async edit(@Param() params: FindOneParams, @Body() body:Edit){
        return await this.estudianteEdit.run(
            params.idEstudiante,
            body.nameEstudiante,
            body.correoEstudiante,
            body.direccionEstudiante,
            body.telefonoEstudiante,  
        );
    }

    @Delete(':id')
    async delete(@Param() params: FindOneParams){
        return await this.estudianteDelete.run(params.idEstudiante)
    }
}
