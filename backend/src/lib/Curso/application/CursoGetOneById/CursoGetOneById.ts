

import { Curso } from "../../domain/Curso";
import { CursoErrorValue } from "../../domain/CursoErrorValue";
import { CursoId } from "../../domain/CursoId";
import { CursoRepository } from "../../domain/CursoRepository";

export class CursoGetOneById {

    constructor (private repository: CursoRepository) {}

    async run (idCurso:string):Promise<Curso>{
        
        const curso = await this.repository.getOneById( new CursoId(idCurso));
        if(!curso) throw new CursoErrorValue("curso no encontrado");
        return curso
        
    }


}


