
import { ProfesorDirection } from "./ProfesorDirection"
import { ProfesorEmail } from "./ProfesorEmail"
import { ProfesorId } from "./ProfesorId"
import { ProfesorName } from "./ProfesorName"
import {  ProfesorTelefono } from "./ProfesorTelefono"

export class Profesor {
    idProfesor: ProfesorId
    nameProfesor: ProfesorName
    emailProfesor: ProfesorEmail
    directionProfesor: ProfesorDirection
    telefonoProfesor: ProfesorTelefono

    constructor(
        idProfesor: ProfesorId,
        nameProfesor: ProfesorName,
        emailProfesor: ProfesorEmail,
        directionProfesor:ProfesorDirection,
        telefonoProfesor: ProfesorTelefono) {
        this.idProfesor = idProfesor
        this.nameProfesor = nameProfesor
        this.emailProfesor = emailProfesor
        this.directionProfesor = directionProfesor
        this.telefonoProfesor = telefonoProfesor
    }

    public datoscompletos() {

        return `${this.idProfesor} - ${this.nameProfesor} - ${this.emailProfesor}  `

    }

    public toPlainObject() {

        return {
            idProfesor: this.idProfesor.value,
            nameProfesor: this.nameProfesor.value,
            emailProfesor: this.emailProfesor.value,
            directionProfesor: this.directionProfesor.value,
            telefonoProfesor: this.telefonoProfesor.value
        }

    }

}


