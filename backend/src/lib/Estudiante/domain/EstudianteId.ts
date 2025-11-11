export class EstudianteId{
    value: string;

    constructor(value:string){
        this.value = value;
        this.validar()
    }

    private validar(){
        if (this.value.length<5){
            throw new Error ("Id del Estudiante es menor a 5 digitos")
        }
    }
}