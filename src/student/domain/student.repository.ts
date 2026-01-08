import { IStudentEntity } from "./student.entity";

export interface IStudentRepository {
    create(student: IStudentEntity): Promise<IStudentEntity>;
}