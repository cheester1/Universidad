import { IsString,Length,IsEmail } from "class-validator"


export class Create{
    @IsString()
    @Length(5,255)
    idProfesor:string
    @IsString()
    nameProfesor:string
    @IsEmail()
    emailProfesor:string
    @IsString()
    directionProfesor:string
    @IsString()
    telefonoProfesor:string
}

export class FindOneParams{
    @IsString()
    @Length(1,255)
    idProfesor:string
}

export class Edit{
    
    @IsString()
    nameProfesor:string
    @IsEmail()
    emailProfesor:string
    @IsString()
    directionProfesor:string
    @IsString()
    telefonoProfesor:string
}