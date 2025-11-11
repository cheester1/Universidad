export class CursoId {
    value: string

    constructor (value: string) {

       this.value =value
       this.validar()
       
    }

    private validar(){
        if(this.value.length>10){
            throw new Error ("Id del Curso mayor a 10 digitos")
        }
    }
}


