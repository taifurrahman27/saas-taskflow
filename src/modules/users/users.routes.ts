import { Router } from "express";
import * as usersController from "./users.controller";

export const userRoutes = Router();

userRoutes.post("/", usersController.createUser);
userRoutes.get("/", usersController.getAllUsers);
userRoutes.get("/:id", usersController.getUserById);
