import axios from "axios";
import type { User } from "../types/user";

const API_URL = "http://localhost:3000/users";

export const getUsers = async () => {
  const res = await axios.get<User[]>(API_URL);
  return res.data;
};

export const createUser = async (data: User) => {
  const res = await axios.post(API_URL, data);
  return res.data;
};

export const updateUser = async (id: number, data: User) => {
  const res = await axios.put(`${API_URL}/${id}`, data);
  return res.data;
};

export const deleteUser = async (id: number) => {
  await axios.delete(`${API_URL}/${id}`);
};