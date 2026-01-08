import { Router } from "express";
import { PGRepository } from "../repository/pg.repository";
import { StudentUseCase } from "../../application/student.useCase";
import { StudentController } from "../controllers/student.controller";

const routes = Router();

const studentRepository = new PGRepository();
const studentUseCase = new StudentUseCase(studentRepository);
const studentController = new StudentController(studentUseCase);

routes.post("/", studentController.createStudent);

export default routes;
