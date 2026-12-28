import type { Request, Response } from "express";
import * as usersService from "./users.service";
import { createUserSchema } from "./users.validation";
import { z } from "zod";

export const createUser = async (req: Request, res: Response) => {
  const parsedData = createUserSchema.safeParse(req.body);

  if (!parsedData.success) {
    res.status(400).json({
      success: false,
      message: parsedData.error.issues[0]?.message ?? "Validation Failed",
      error: z.flattenError(parsedData.error),
    });
    return;
  }

  const result = await usersService.createUser(parsedData.data);
  if (!result.ok) {
    res.status(409).json({ success: false, message: result.error });
    return;
  }

  res.status(201).json({
    success: true,
    message: "User created successfully",
    data: result.data,
  });
};

export const getAllUsers = async (_req: Request, res: Response) => {
  const users = await usersService.getAllUsers();
  res.status(200).json({
    success: true,
    message: "Users retrieved successfully",
    data: users,
  });
};

export const getUserById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const user = await usersService.getUserById(id);
  if (!user) {
    res.status(404).json({ success: false, message: "User not found" });
    return;
  }

  res.status(200).json({
    success: true,
    message: "User retrieved successfully",
    data: user,
  });
};

export const updateUser = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const result = await usersService.updateUser(id, req.body);

  if (!result.ok) {
    const statusCode = result.reason === "NOT_FOUND" ? 404 : 409;
    res.status(statusCode).json({
      success: false,
      message: result.error,
    });
    return;
  }

  res.status(200).json({
    success: true,
    message: "User updated successfully",
    data: result.data,
  });
};

export const deleteUser = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const user = await usersService.deleteUser(id);

  if (!user) {
    res.status(403).json({
      success: false,
      message: "User not found",
    });
    return;
  }

  res.status(200).json({
    success: true,
    message: "User deleted successfully",
    data: user,
  });
};
