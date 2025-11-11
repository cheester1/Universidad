import { IsString,Length } from "class-validator"


export class Create{
    @IsString()
    @Length(5,255)
    idCurso:string
    @IsString()
    nameCurso:string}

export class FindOneParams{
    @IsString()
    @Length(1,255)
    idCurso:string
}

export class Edit{
    
    @IsString()
    nameCurso:string
}