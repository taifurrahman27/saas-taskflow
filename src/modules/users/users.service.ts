import type { NewUser } from "../../db/schema/users";
import * as usersRepository from "./users.repository";

export const getAllUsers = () => {
  return usersRepository.findAll();
};

export const getUserById = (id: number) => {
  return usersRepository.findById(id);
};

export const createUser = async (payload: NewUser) => {
  const existing = await usersRepository.findByEmail(payload.email);
  if (existing) {
    return { ok: false as const, error: "Email already in use" };
  }

  const user = await usersRepository.create(payload);
  return { ok: true as const, data: user };
};
