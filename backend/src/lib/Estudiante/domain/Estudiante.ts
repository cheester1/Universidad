import { EstudianteId } from "./EstudianteId"
import { EstudianteNombre } from "./EstudianteNombre"
import { EstudianteCorreo } from "./EstudianteCorreo"
import { EstudianteDirec } from "./EstudianteDirec"
import { EstudianteTel } from "./EstudianteTel"

export class Estudiante{
    id:EstudianteId
    name:EstudianteNombre
    correo:EstudianteCorreo
    direccion:EstudianteDirec
    telefono:EstudianteTel


    constructor(id:EstudianteId, name:EstudianteNombre, correo:EstudianteCorreo, direccion:EstudianteDirec,  telefono:EstudianteTel){
        this.id = id
        this.name = name
        this.correo = correo
        this.direccion = direccion
        this.telefono = telefono
    }

    public datosCompletos(){
        return `${this.id} - ${this.name} - ${this.correo} - ${this.direccion} - ${this.telefono}`
    }

    public toPlainObject(){
        return{
            id:this.id.value,
            name:this.name.value,
            correo:this.correo.value,
            direccion:this.direccion.value,
            telefono:this.telefono.value
        }
    }
}