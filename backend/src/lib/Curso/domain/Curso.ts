import {CursoId} from "./CursoId"
import { CursoName } from "./CursoName"

export class Curso {
    idCurso: CursoId
    nameCurso: CursoName

    constructor (idCurso: CursoId,nameCurso: CursoName) {

       this.idCurso =idCurso 
       this.nameCurso =nameCurso 
       
    }

    public datoscompletos() {

        return `${this.idCurso} - ${this.nameCurso} `

    }

    public toPlainObject() {

        return{
            idCurso:this.idCurso.value,
            nameCurso:this.nameCurso.value
        }

    }

}


