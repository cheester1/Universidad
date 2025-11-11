import { Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";
import { ProfesorRepository } from "../../domain/ProfesorRepository";
import { TypeOrmProfesorEntity } from "./TypeOrmProfesorEntity";
import { Profesor } from "../../domain/Profesor";
import { ProfesorDirection } from "../../domain/ProfesorDirection";
import { ProfesorTelefono } from "../../domain/ProfesorTelefono";
import { ProfesorEmail } from "../../domain/ProfesorEmail";
import { ProfesorName } from "../../domain/ProfesorName";
import { ProfesorId } from "../../domain/ProfesorId";


export class  TypeOrmProfesorRepository implements ProfesorRepository{
    constructor (@InjectRepository(TypeOrmProfesorEntity)
    private readonly repository:Repository<TypeOrmProfesorEntity>){

    }
    
     
        private mapDomain(u: TypeOrmProfesorEntity){

            return new Profesor(
                new ProfesorId(u.idProfesor),
                new ProfesorName(u.nameProfesor),
                new ProfesorEmail(u.emailProfesor),
                new ProfesorDirection(u.directionProfesor),
                new ProfesorTelefono(u.telefonoProfesor),
            )
            
         
     }

     async getAll():Promise<Profesor[]>{
        const profesores = await this.repository.find();
        return profesores.map((u)=>this.mapDomain(u))
         
     }

     async getOneById(id:ProfesorId):Promise<Profesor|null>{
        const profesor = await this.repository.findOne({
            where:{
                idProfesor:id.value,
            }
        });
        if(!profesor) return null;
        return this.mapDomain(profesor);
         
     }

     async edit(profesor: Profesor): Promise<void> {
         await this.repository.update(profesor.idProfesor.value,{
            nameProfesor:profesor.nameProfesor.value,
            emailProfesor:profesor.emailProfesor.value,
            directionProfesor:profesor.directionProfesor.value,
            telefonoProfesor:profesor.telefonoProfesor.value,
         })
     }

     async create(profesor: Profesor): Promise<void> {
         await this.repository.save({
            nameProfesor:profesor.nameProfesor.value,
            emailProfesor:profesor.emailProfesor.value,
            directionProfesor:profesor.directionProfesor.value,
            telefonoProfesor:profesor.telefonoProfesor.value,
     })
    }
    async delete(id: ProfesorId): Promise<void> {
         await this.repository.delete(id.value);
    }

}