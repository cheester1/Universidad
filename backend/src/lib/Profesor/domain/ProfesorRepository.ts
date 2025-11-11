import { Profesor } from "./Profesor";
import { ProfesorId } from "./ProfesorId";


export interface ProfesorRepository{
    create (user:Profesor):Promise<void>
    getAll ():Promise<Profesor[]>;
    getOneById(id:ProfesorId):Promise<Profesor|null>;
    edit (user:Profesor):Promise<void>
    delete (id:ProfesorId):Promise<void>
}