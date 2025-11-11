import { Estudiante} from "../../domain/Estudiante";
import { EstudianteRepository} from "../../domain/EstudianteRepository";

export class GetAllEstudiante {

    constructor (private repository: EstudianteRepository) {}

    async run ():Promise<Estudiante[]>{
        return this.repository.getAll()
    }


}
