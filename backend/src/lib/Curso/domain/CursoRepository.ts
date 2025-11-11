
import { Curso } from "./Curso";
import { CursoId } from "./CursoId";

export interface CursoRepository{
    create (Curso:Curso):Promise<void>
    getAll ():Promise<Curso[]>;
    getOneById(idCurso:CursoId):Promise<Curso|null>;
    edit (Curso:Curso):Promise<void>
    delete (idCurso:CursoId):Promise<void>
}