import { Estudiante } from "../../domain/Estudiante";
import { EstudianteErrorValue } from "../../domain/EstudianteErrorValue";
import { EstudianteId } from "../../domain/EstudianteId";
import { EstudianteRepository } from "../../domain/EstudianteRepository";


export class GetOneByIdEstudiante {

    constructor (private repository: EstudianteRepository) {}

    async run (id:string):Promise<Estudiante>{
        
        const user = await this.repository.getOneById( new EstudianteId(id));
        if(!user) throw new EstudianteErrorValue("Estudiante no encontrado");
        return user
        
    }


}