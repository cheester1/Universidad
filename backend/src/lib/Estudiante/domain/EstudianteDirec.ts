export class EstudianteDirec{
    value:string


    constructor(value:string){
        this.value = value
        this.validar()
    }

    private validar(){
        if(this.value.length<10){
            throw new Error("El nombre de la direccion no es valida")
        }
    }
}