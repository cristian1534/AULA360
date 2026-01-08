import { Request, Response } from "express";
import { SchoolUseCase } from "../../application/school.useCase";
import { HttpResponse } from "../helpers/error.handler";
import { schoolSchema } from "../helpers/schema.validator";

export class SchoolController {
  constructor(
    private readonly schoolUseCase: SchoolUseCase,
    private readonly httpResponse: HttpResponse = new HttpResponse()
  ) {}
  public createSchool = async (req: Request, res: Response): Promise<any> => {
    try {
      const { error } = schoolSchema.validate(req.body);
      if (error) {
        return this.httpResponse.BadRequest(res, error.details[0].message);
      }

      const schoolCreated = await this.schoolUseCase.createSchool(req.body);
      return this.httpResponse.Ok(res, schoolCreated);
    } catch (error) {
      return this.httpResponse.InternalServerError(
        res,
        (error as Error).message
      );
    }
  };
}
