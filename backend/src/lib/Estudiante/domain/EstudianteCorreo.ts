export class EstudianteCorreo{
    value: string;

    constructor(value:string){
        this.value = value;
        this.validar()
    }

    private validar(){
        if (!this.value.includes("@") || !this.value.includes(".")){
            throw new Error ("Este valor no es un correo valido")
        }
    }
}