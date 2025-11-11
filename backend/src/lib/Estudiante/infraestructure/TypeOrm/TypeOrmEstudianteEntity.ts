import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('estudiante')
export class TypeOrmEstudianteEntity{
    @PrimaryGeneratedColumn()
    idEstudiante:string

    @Column()
    nameEstudiante:string

    @Column()
    correoEstudiante:string

    @Column()
    direccionEstudiante:string

    @Column()
    telefonoEstudiante:number

}

