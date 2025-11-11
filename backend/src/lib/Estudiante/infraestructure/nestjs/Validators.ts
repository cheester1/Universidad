import { IsString,Length,IsEmail, IsNumber } from "class-validator"


export class Create{
    @IsString()
    idEstudiante:string
    @IsString()
    nameEstudiante:string
    @IsString()
    direccionEstudiante:string
    @IsEmail()
    correoEstudiante:string
    @IsNumber()
    telefonoEstudiante:number
    
}

export class FindOneParams{
    @IsString()
    @Length(1,255)
    idEstudiante:string
}

export class Edit{

    @IsString()
    nameEstudiante:string
    @IsString()
    direccionEstudiante:string
    @IsEmail()
    correoEstudiante:string
    @IsNumber()
    telefonoEstudiante:number
    
}