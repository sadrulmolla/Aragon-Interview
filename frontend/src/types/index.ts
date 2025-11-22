export enum TaskStatus {
  TODO = 'todo',
  IN_PROGRESS = 'in-progress',
  DONE = 'done',
}

export interface Board {
  title: string;
  description?: string;
  tasks?: Task[];
}

export interface Task {
  id: number;
  title: string;
  description?: string;
  status: TaskStatus;
}
