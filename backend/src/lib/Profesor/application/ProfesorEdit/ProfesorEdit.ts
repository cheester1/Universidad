import { Profesor } from "../../domain/Profesor";
import { ProfesorDirection } from "../../domain/ProfesorDirection";
import { ProfesorEmail } from "../../domain/ProfesorEmail";
import { ProfesorId } from "../../domain/ProfesorId";
import { ProfesorName } from "../../domain/ProfesorName";
import { ProfesorRepository } from "../../domain/ProfesorRepository";
import { ProfesorTelefono } from "../../domain/ProfesorTelefono";

export class ProfesorEdit {

    constructor (private repository: ProfesorRepository) {

       
    }
    async run (
        idProfesor: string,
        nameProfesor: string,
        emailProfesor: string,
        direccionProfesor: string,
        telefonoProfesor: string,
    ):Promise<void>{
        const profesor = new Profesor (
                    new ProfesorId(idProfesor),
                    new ProfesorName(nameProfesor),
                    new ProfesorEmail(emailProfesor),
                    new ProfesorDirection(direccionProfesor),
                    new ProfesorTelefono(telefonoProfesor),

        );return this.repository.edit(profesor)
    }


}


