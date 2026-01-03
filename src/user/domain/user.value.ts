import { IAuthEntity, IUserEntity } from "./user.entity";

export class UserValue implements IUserEntity, IAuthEntity {
  uuid: string;
  id: string;
  name: string;
  email: string;
  password: string;

  constructor(props: IUserEntity) {
    this.uuid = props.uuid;
    this.id = props.id;
    this.name = props.name;
    this.email = props.email;
    this.password = props.password;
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
