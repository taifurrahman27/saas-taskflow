import type { Request, Response } from "express";
import * as usersService from "./users.service";
import { sendResponse } from "../../utilities/sendResponse";

const userNotFound = (res: Response): void => {
  sendResponse(res, {
    statusCode: 404,
    success: false,
    message: "User not found",
  });
};

export const createUser = async (req: Request, res: Response) => {
  const result = await usersService.createUser(req.body);
  if (!result.ok) {
    sendResponse(res, {
      statusCode: 409,
      success: false,
      message: result.error,
    });
    return;
  }

  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "User created successfully",
    data: result.data,
  });
};

export const getAllUsers = async (_req: Request, res: Response) => {
  const users = await usersService.getAllUsers();
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Users retrieved successfully",
    data: users,
  });
};

export const getUserById = async (req: Request, res: Response) => {
  const user = await usersService.getUserById(Number(req.params.id));
  if (!user) return userNotFound(res);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "User retrieved successfully",
    data: user,
  });
};

export const updateUser = async (req: Request, res: Response) => {
  const result = await usersService.updateUser(Number(req.params.id), req.body);
  if (!result.ok) return userNotFound(res);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "User updated successfully",
    data: result,
  });
};

export const deleteUser = async (req: Request, res: Response) => {
  const user = await usersService.deleteUser(Number(req.params.id));
  if (!user) return userNotFound(res);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "User deleted successfully",
    data: user,
  });
};
