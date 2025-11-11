import { EstudianteId } from "../../domain/EstudianteId";
import { EstudianteRepository} from "../../domain/EstudianteRepository";


export class DeleteEstudiante {

    constructor (private repository: EstudianteRepository) {}

    async run (idEstudiante: string):Promise<void>{
        await this.repository.delete(new EstudianteId(idEstudiante))
    }


}