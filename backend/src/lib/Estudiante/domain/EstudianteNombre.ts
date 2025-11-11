// Archivo para validar el nombre que 

export class EstudianteNombre{
    value:string


    constructor(value:string){
        this.value = value
        this.validar()
    }

    private validar(){
        if(this.value.length<3){
            throw new Error("El nombre del estudiante tiene menos de 3 caracteres")
        }
    }
}