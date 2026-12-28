import { Router } from "express";
import * as usersController from "./users.controller";
import { validateRequestByZod } from "../../middlewares/validateRequestZod";
import { createUserSchema } from "./users.validation";

export const userRoutes = Router();

userRoutes.post(
  "/",
  validateRequestByZod(createUserSchema),
  usersController.createUser,
);
userRoutes.get("/", usersController.getAllUsers);
userRoutes.get("/:id", usersController.getUserById);
userRoutes.patch("/:id", usersController.updateUser);
userRoutes.delete("/:id", usersController.deleteUser);
