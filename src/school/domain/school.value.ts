import { ISchoolEntity } from "./school.entity";

export class SchoolValue implements ISchoolEntity {
  uuid: string;
  id: string;
  name: string;
  address: string;
  email: string;
  phone: number;

  constructor(school: ISchoolEntity) {
    this.uuid = school.uuid;
    this.id = school.id;
    this.name = school.name;
    this.address = school.address;
    this.email = school.email;
    this.phone = school.phone;
  }
}
