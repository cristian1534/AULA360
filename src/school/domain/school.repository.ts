import { ISchoolEntity } from "./school.entity";

export interface ISchoolRepository {
  create(school: ISchoolEntity): Promise<ISchoolEntity | null>;
}
