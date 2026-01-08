import { Router } from "express";
import { PGRepository } from "../repository/pg.repository";
import { SchoolUseCase } from "../../application/school.useCase";
import { SchoolController } from "../controllers/school.controller";

const routes = Router();

const schoolRepository = new PGRepository();
const schoolUseCase = new SchoolUseCase(schoolRepository);
const schoolController = new SchoolController(schoolUseCase);

routes.post("/", schoolController.createSchool);

export default routes;
