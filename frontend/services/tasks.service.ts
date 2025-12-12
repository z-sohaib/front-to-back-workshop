import { api } from "../lib/api";
import { Task } from "../types/task";

export const fetchTasks = async (): Promise<Task[]> => {
  const res = await api.get("/tasks");
  return res.data;
};

export const addTask = async (title: string): Promise<Task> => {
  const res = await api.post("/tasks", { title, completed: false });
  return res.data;
};

export const updateTask = async (
  id: number,
  completed: boolean,
): Promise<Task> => {
  const res = await api.put(`/tasks/${id}`, { completed });
  return res.data;
};

export const removeTask = async (id: number): Promise<void> => {
  await api.delete(`/tasks/${id}`);
};
