export interface IAuthEntity {
  email: string;
  password: string;
}

export interface IParentEntity extends IAuthEntity {
  uuid: string;
  id: string;
  name: string;
  role?: "PARENT";
  school_id?: number | null;
}
