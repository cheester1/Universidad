import { Estudiante } from "./Estudiante";
import { EstudianteId } from "./EstudianteId";

export interface EstudianteRepository{
    create (Estudiante:Estudiante): Promise <void>
    getAll() :Promise<Estudiante[]>;
    getOneById(id: EstudianteId): Promise <Estudiante|null>
    edit(Producto:Estudiante):Promise<void>
    delete(id:EstudianteId):Promise<void>
}