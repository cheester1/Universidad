export class EstudianteTel{
    value:number


    constructor(value:number){
        this.value = value
        this.validar()
    }

    private validar(){
        const telefonoStr = this.value.toString();

        if (telefonoStr.length !== 9){
            throw new Error("El número de teléfono no es válido")
        }
    }
    
}