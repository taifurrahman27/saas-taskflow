import * as usersRepository from "./users.repository";

export const getAllUsers = () => {
  return usersRepository.findAll();
};

export const getUserById = (id: number) => {
  return usersRepository.findById(id);
};
