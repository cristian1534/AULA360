import { ISchoolEntity } from "../domain/school.entity";
import { v4 as uuiGenerator } from "uuid";
import { ISchoolRepository } from "../domain/school.repository";
import { SchoolValue} from "../domain/school.value";

export class SchoolUseCase {
  constructor(private readonly schoolRepository: ISchoolRepository) {}

  public async createSchool(school: ISchoolEntity) {
    const uuid = uuiGenerator();
    const schoolValue = new SchoolValue({ ...school, uuid });
    const schoolCreated = await this.schoolRepository.create(schoolValue);
    return schoolCreated;
  }
}