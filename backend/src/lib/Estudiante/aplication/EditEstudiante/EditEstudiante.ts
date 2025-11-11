import { Estudiante } from "../../domain/Estudiante";
import { EstudianteCorreo } from "../../domain/EstudianteCorreo";
import { EstudianteDirec } from "../../domain/EstudianteDirec";
import { EstudianteId } from "../../domain/EstudianteId";
import { EstudianteNombre } from "../../domain/EstudianteNombre";
import { EstudianteRepository } from "../../domain/EstudianteRepository";
import { EstudianteTel } from "../../domain/EstudianteTel";


export class EditEstudiante {

    constructor (private repository: EstudianteRepository) {

       
    }
    async run (
        idEstudiante: string,
        nameEstudiante: string,
        correoEstudiante: string,
        direccionEstudiante: string,
        telefonoEstudiante:number

    ):Promise<void>{
        const estudiante = new Estudiante(
            new EstudianteId(idEstudiante),
            new EstudianteNombre(nameEstudiante),
            new EstudianteCorreo(correoEstudiante),
            new EstudianteDirec(direccionEstudiante),
            new EstudianteTel(telefonoEstudiante)
        );return this.repository.edit(estudiante)
    }


} 