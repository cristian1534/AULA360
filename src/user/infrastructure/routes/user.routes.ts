import { Router } from "express";
import { PGRepository } from "../repository/pg.repository";
import { UserUseCase } from "../../application/user.useCase";
import { UserController } from "../controllers/user.controller";

const routes = Router();

const userRepository = new PGRepository();
const userUseCase = new UserUseCase(userRepository);
const userController = new UserController(userUseCase);

routes.post("/", userController.createUser);

routes.post("/auth", userController.logIn);

export default routes;
