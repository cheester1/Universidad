import { Curso } from "../domain/Curso";
import { CursoId } from "../domain/CursoId";
import { CursoRepository } from "../domain/CursoRepository";

export class CursoInMemory implements CursoRepository{
    private cursos:Curso[] = [];

    async create(curso: Curso): Promise<void> {
        this.cursos.push(curso)
    }
    
    async getAll(): Promise<Curso[]>{

        return this.cursos;
    }
    async getOneById(idCurso: CursoId): Promise<Curso | null> {
        return this.cursos.find((curso) => curso.idCurso.value === idCurso.value)|| null
    }

    async edit(curso:Curso): Promise<void>{
        const index = this.cursos.findIndex((u) => u.idCurso.value == curso.idCurso.value);
    }

    async delete(idCurso:CursoId): Promise<void>{
        this.cursos = this.cursos.filter((curso) => curso.idCurso.value != idCurso.value);
    }


}