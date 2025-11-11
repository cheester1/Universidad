
import { ProfesorId } from "../../domain/ProfesorId";
import { ProfesorRepository } from "../../domain/ProfesorRepository";

export class ProfesorDelete {

    constructor (private repository: ProfesorRepository) {}

    async run (idProfesor: string):Promise<void>{
        await this.repository.delete(new ProfesorId(idProfesor))
    }


}


