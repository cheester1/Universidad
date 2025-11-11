export class ProfesorTelefono {
    value: string

    constructor (value: string) {

       this.value =value
       this.validar()
       
    }

    private validar(){
        if(this.value.length>9){
            throw new Error ("El telefono del del profesor debe tener 9 digitos")
        }
    }
}


