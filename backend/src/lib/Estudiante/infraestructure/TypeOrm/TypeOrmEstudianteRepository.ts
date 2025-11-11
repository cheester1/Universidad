import { Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";
import { TypeOrmEstudianteEntity } from "./TypeOrmEstudianteEntity";
import { EstudianteRepository } from "../../domain/EstudianteRepository";
import { Estudiante } from "../../domain/Estudiante";
import { EstudianteId } from "../../domain/EstudianteId";
import { EstudianteNombre } from "../../domain/EstudianteNombre";
import { EstudianteCorreo } from "../../domain/EstudianteCorreo";
import { EstudianteDirec } from "../../domain/EstudianteDirec";
import { EstudianteTel } from "../../domain/EstudianteTel";


export class  TypeOrmEstudianteRepository implements EstudianteRepository{
    constructor (@InjectRepository(TypeOrmEstudianteEntity)
    private readonly repository:Repository<TypeOrmEstudianteEntity>){

    }
    
     
        private mapDomain(e: TypeOrmEstudianteEntity){

            return new Estudiante(
                new EstudianteId(e.idEstudiante),
                new EstudianteNombre(e.nameEstudiante),
                new EstudianteCorreo(e.correoEstudiante),
                new EstudianteDirec(e.direccionEstudiante),
                new EstudianteTel(e.telefonoEstudiante),
            )
            
         
     }

     async getAll():Promise<Estudiante[]>{
        const Estudiantes = await this.repository.find();
        return Estudiantes.map((u)=>this.mapDomain(u))
         
     }

     async getOneById(idEstudiante:EstudianteId):Promise<Estudiante|null>{
        const estudiante = await this.repository.findOne({
            where:{
                idEstudiante:idEstudiante.value,
            }
        });
        if(!estudiante) return null;
        return this.mapDomain(estudiante);
         
     }

     async edit(estudiante: Estudiante): Promise<void> {
         await this.repository.update(estudiante.id.value,{
            nameEstudiante:estudiante.name.value,
            correoEstudiante:estudiante.correo.value,
            direccionEstudiante:estudiante.direccion.value,
            telefonoEstudiante:estudiante.telefono.value,
         })
     }

     async create(estudiante: Estudiante): Promise<void> {
         await this.repository.save({
            
            nameEstudiante:estudiante.name.value,
            correoEstudiante:estudiante.correo.value,
            direccionEstudiante:estudiante.direccion.value,
            telefonoEstudiante:estudiante.telefono.value,
         })
    }
    async delete(idEstudiante: EstudianteId): Promise<void> {
         await this.repository.delete(idEstudiante.value);
    }

}