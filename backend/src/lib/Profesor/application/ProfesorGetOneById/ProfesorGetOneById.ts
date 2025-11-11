import { Profesor } from "../../domain/Profesor";
import { ProfesorErrorValue } from "../../domain/ProfesorErrorValue";
import { ProfesorId } from "../../domain/ProfesorId";
import { ProfesorRepository } from "../../domain/ProfesorRepository";


export class ProfesorGetOneById {

    constructor (private repository: ProfesorRepository) {}

    async run (idProfesor:string):Promise<Profesor>{
        
        const profesor = await this.repository.getOneById( new ProfesorId(idProfesor));
        if(!profesor) throw new ProfesorErrorValue("Profesor no encontrado");
        return profesor
        
    }


}


