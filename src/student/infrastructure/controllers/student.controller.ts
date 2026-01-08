import { Request, Response } from "express";
import { StudentUseCase } from "../../application/student.useCase";
import { HttpResponse } from "../helpers/error.handler";
import { studentSchema } from "../helpers/schema.validator";

export class StudentController {
  constructor(
    private readonly studentUseCase: StudentUseCase,
    private readonly httpResponse: HttpResponse = new HttpResponse()
  ) {}

  public createStudent = async (req: Request, res: Response): Promise<any> => {
    try {
      const { error } = studentSchema.validate(req.body);
      if (error) {
        return this.httpResponse.BadRequest(res, error.details[0].message);
      }

      const studentCreated = await this.studentUseCase.createStudent(req.body);
      return this.httpResponse.Ok(res, studentCreated);
    } catch (error) {
      return this.httpResponse.InternalServerError(
        res,
        (error as Error).message
      );
    }
  };
}