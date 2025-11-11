import { Curso } from "../../domain/Curso";
import { CursoId } from "../../domain/CursoId";
import { CursoName } from "../../domain/CursoName";
import { CursoRepository } from "../../domain/CursoRepository";

export class CursoCreate {

    constructor (private repository: CursoRepository) {

       
    }
    async run (
        idCurso: string,
        nameCurso: string,
    ):Promise<void>{
        const curso = new Curso (
            new CursoId(idCurso),
            new CursoName(nameCurso)

        );return this.repository.create(curso)
    }


}


