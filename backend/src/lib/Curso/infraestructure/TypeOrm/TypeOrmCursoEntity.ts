import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('cursos')
export class  TypeOrmCursoEntity{
    @PrimaryGeneratedColumn()
    idCurso:string

    @Column()
    nameCurso:string

} 