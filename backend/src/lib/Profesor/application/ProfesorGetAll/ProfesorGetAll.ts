

import { Profesor } from "../../domain/Profesor";
import { ProfesorRepository } from "../../domain/ProfesorRepository";

export class ProfesorGetAll {

    constructor (private repository: ProfesorRepository) {}

    async run ():Promise<Profesor[]>{
        return this.repository.getAll()
    }


}


