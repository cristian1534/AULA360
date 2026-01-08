import { IParentEntity, IAuthEntity } from "../domain/user.entity";
import { v4 as uuiGenerator } from "uuid";
import { IUserRepository } from "../domain/user.repository";
import { UserValue } from "../domain/user.value";
import bcrypt from "bcryptjs";

export class UserUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  public async createUser(user: IParentEntity) {
    const uuid = uuiGenerator();
    const userValue = new UserValue({ ...user, uuid });
    const userCreated = await this.userRepository.create(userValue);
    return userCreated;
  }

  public async logUser(credentials: IAuthEntity) {
    const userLogged = await this.userRepository.logIn(credentials);

    if (!userLogged) {
      return null;
    }

    const isPasswordValid = await bcrypt.compare(
      credentials.password,
      userLogged.password
    );
    if (!isPasswordValid) {
      return null;
    }

    return userLogged;
  }
}
