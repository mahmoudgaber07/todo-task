export type TaskStatus = "backlog" | "inprogress" | "review" | "done";

export interface Task {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
}

export interface CreateTaskPayload {
  title: string;
  description: string;
  status: TaskStatus;
}
