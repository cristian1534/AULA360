import { IAuthEntity, IUserEntity } from "./user.entity";

export interface IUserRepository {
    create(user: IUserEntity): Promise<IUserEntity | null>;

    logIn(auth: IAuthEntity): Promise<IUserEntity | null>;
}