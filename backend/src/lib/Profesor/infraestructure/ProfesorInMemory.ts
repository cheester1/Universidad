import { Profesor } from "../domain/Profesor";
import { ProfesorId } from "../domain/ProfesorId";
import { ProfesorRepository } from "../domain/ProfesorRepository";

export class ProfesorInMemory implements ProfesorRepository{
    private profesores:Profesor[] = [];

    async create(profesor: Profesor): Promise<void> {
        this.profesores.push(profesor)
    }
    
    async getAll(): Promise<Profesor[]>{

        return this.profesores;
    }
    async getOneById(idProfesor: ProfesorId): Promise<Profesor | null> {
        return this.profesores.find((profesor) => profesor.idProfesor.value === idProfesor.value)|| null
    }

    async edit(profesor:Profesor): Promise<void>{
        const index = this.profesores.findIndex((p) => p.idProfesor.value == profesor.idProfesor.value);
    }

    async delete(idProfesor:ProfesorId): Promise<void>{
        this.profesores = this.profesores.filter((profesor) => profesor.idProfesor.value != idProfesor.value);
    }


}