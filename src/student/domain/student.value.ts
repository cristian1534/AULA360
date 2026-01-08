import { IStudentEntity } from "./student.entity";

export class StudentValue implements IStudentEntity {
  uuid: string;
  id: string;
  name: string;
  grade: string;
  classroom: string;   
  school_id?: number | null;
  dni: number;   

  constructor(student: IStudentEntity) {
    this.uuid = student.uuid;
    this.id = student.id;
    this.name = student.name;
    this.grade = student.grade;
    this.classroom = student.classroom;
    this.school_id = student.school_id || null;
    this.dni = student.dni;
  }
}