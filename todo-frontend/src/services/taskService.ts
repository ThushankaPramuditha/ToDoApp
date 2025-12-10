import axios from "axios";
import type { Task } from "../types/Task";

const API_URL = "http://localhost:8080/api/tasks";

export const getTasks = async (): Promise<Task[]> => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const createTask = async (task: Partial<Task>): Promise<Task> => {
  const res = await axios.post(API_URL, task);
  return res.data;
};

export const markTaskCompleted = async (id: number): Promise<void> => {
  await axios.put(`${API_URL}/${id}/complete`);
};
