import { Request, Response } from "express";
import { UserUseCase } from "../../application/user.useCase";
import { HttpResponse } from "../helpers/error.handler";
import { userSchema, logSchema } from "../helpers/schema.validator";
import { createToken } from "../helpers/token.creator";
import bcrypt from "bcryptjs";

export class UserController {
  constructor(
    private readonly userUseCase: UserUseCase,
    private readonly httpResponse: HttpResponse = new HttpResponse()
  ) {}

  public createUser = async (req: Request, res: Response): Promise<any> => {
    try {
      const { error } = userSchema.validate(req.body);
      if (error) {
        return this.httpResponse.BadRequest(res, error.details[0].message);
      }

      const hashedPassword = await bcrypt.hash(req.body.password, 10);
      const userData = { ...req.body, password: hashedPassword };

      const userCreated = await this.userUseCase.createUser(userData);
      return this.httpResponse.Ok(res, userCreated);
    } catch (error) {
      return this.httpResponse.InternalServerError(
        res,
        (error as Error).message
      );
    }
  };

  public logIn = async ({ body }: Request, res: Response): Promise<any> => {
    try {
      const { error, value } = logSchema.validate(body);
      if (error) {
        return this.httpResponse.BadRequest(res, error.details[0].message);
      }
      const { email, password } = value;

      const user = await this.userUseCase.logUser({ email, password });

      if (!user) {
        return this.httpResponse.Unauthorized(res, "Email or password invalid");
      }

    

      const token = createToken(user);

      return this.httpResponse.Ok(res, { user: user.name, email: user.email, token });

      
    } catch (error) {
      return this.httpResponse.InternalServerError(
        res,
        (error as Error).message
      );
    }
  };
}
