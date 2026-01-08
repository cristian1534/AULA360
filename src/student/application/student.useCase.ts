import { IStudentEntity } from "../domain/student.entity";
import { v4 as uuiGenerator } from "uuid";
import { IStudentRepository } from "../domain/student.repository";
import { StudentValue } from "../domain/student.value";

export class StudentUseCase {
  constructor(private readonly studentRepository: IStudentRepository) {}

  public async createStudent(school: IStudentEntity) {
    const uuid = uuiGenerator();
    const studentValue = new StudentValue({ ...school, uuid });
    const studentCreated = await this.studentRepository.create(studentValue);
    return studentCreated;
  }
}
