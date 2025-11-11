import { Repository } from "typeorm";
import { CursoRepository } from "../../domain/CursoRepository";
import { InjectRepository } from "@nestjs/typeorm";
import { Curso } from "../../domain/Curso";
import { CursoId } from "../../domain/CursoId";
import { TypeOrmCursoEntity } from "./TypeOrmCursoEntity";
import { CursoName } from "../../domain/CursoName";

export class  TypeOrmCursoRepository implements CursoRepository{
    constructor (@InjectRepository(TypeOrmCursoEntity)
    private readonly repository:Repository<TypeOrmCursoEntity>){

    }
    
     
        private mapDomain(u: TypeOrmCursoEntity){

            return new Curso(
                new CursoId(u.idCurso),
                new CursoName(u.nameCurso)
            )
            
         
     }

     async getAll():Promise<Curso[]>{
        const Users = await this.repository.find();
        return Users.map((u)=>this.mapDomain(u))
         
     }

     async getOneById(idCurso:CursoId):Promise<Curso|null>{
        const user = await this.repository.findOne({
            where:{
                idCurso:idCurso.value,
            }
        });
        if(!user) return null;
        return this.mapDomain(user);
         
     }

     async edit(curso: Curso): Promise<void> {
         await this.repository.update(curso.idCurso.value,{
            nameCurso:curso.nameCurso.value
         })
     }

     async create(curso: Curso): Promise<void> {
         await this.repository.save({
            nameCurso:curso.nameCurso.value
     })
    }
    async delete(idCurso: CursoId): Promise<void> {
         await this.repository.delete(idCurso.value);
    }

}