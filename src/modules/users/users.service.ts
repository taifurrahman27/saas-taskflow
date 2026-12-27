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

export const updateUser = async (id: number, payload: Partial<NewUser>) => {
  const existing = await usersRepository.findById(id);
  if (!existing) {
    return {
      ok: false as const,
      reason: "NOT_FOUND" as const,
      error: "user not found",
    };
  }

  if (payload.email !== undefined) {
    const emailOwner = await usersRepository.findByEmail(payload.email);
    if (emailOwner && emailOwner.id !== id) {
      return {
        ok: false as const,
        reason: "EMAIL_TAKEN" as const,
        error: "Email is already in use",
      };
    }
  }

  const updated = await usersRepository.update(id, payload);

  if (!updated) {
    return {
      ok: false as const,
      reason: "NOT_FOUND" as const,
      error: "user not found",
    };
  }

  return {
    ok: true as const,
    data: updated,
  };
};

export const deleteUser = (id: number) => {
  return usersRepository.remove(id);
};
