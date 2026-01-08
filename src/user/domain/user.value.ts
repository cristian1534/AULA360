import { IAuthEntity, IParentEntity } from "./user.entity";

export class UserValue implements IParentEntity, IAuthEntity {
  uuid: string;
  id: string;
  name: string;
  email: string;
  password: string;
  role: "PARENT";
  school_id?: number | null;

  constructor(props: IParentEntity) {
    this.uuid = props.uuid;
    this.id = props.id;
    this.name = props.name;
    this.email = props.email;
    this.password = props.password;
    this.role = props.role ?? "PARENT";
    this.school_id = props.school_id || null;
  }
}

export class AuthValue implements IAuthEntity {
  email: string;
  password: string;
  constructor(props: IAuthEntity) {
    this.email = props.email;
    this.password = props.password;
  }
}
