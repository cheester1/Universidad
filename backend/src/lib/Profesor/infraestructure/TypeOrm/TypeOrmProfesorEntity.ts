import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('profesores')
export class  TypeOrmProfesorEntity{
    @PrimaryGeneratedColumn()
    idProfesor:string

    @Column()
    nameProfesor:string

    @Column()
    emailProfesor:string

    @Column()
    directionProfesor:string

    @Column()
    telefonoProfesor:string
} 