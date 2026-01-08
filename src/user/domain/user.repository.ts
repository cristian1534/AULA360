import { IAuthEntity, IParentEntity } from "./user.entity";

export interface IUserRepository {
    create(user: IParentEntity): Promise<IParentEntity | null>;
    logIn(auth: IAuthEntity): Promise<IParentEntity | null>;
}