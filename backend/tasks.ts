// Simple in-memory storage
interface Task {
  id: number;
  title: string;
  completed: boolean;
}

let tasks: Task[] = [
  { id: 1, title: "Learn React", completed: false },
  { id: 2, title: "Build CRUD App", completed: false },
];

export function getAllTasks(): Task[] {
  return tasks;
}

export function getTask(id: number): Task | undefined {
  return tasks.find((t) => t.id === id);
}

export function createTask(task: Omit<Task, "id">): Task {
  const newTask: Task = { id: Date.now(), ...task };
  tasks.push(newTask);
  return newTask;
}

export function updateTask(
  id: number,
  updates: Partial<Omit<Task, "id">>,
): Task | null {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return null;

  tasks[index] = { ...tasks[index], ...updates };
  return tasks[index];
}

export function deleteTask(id: number): boolean {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return false;

  tasks.splice(index, 1);
  return true;
}
