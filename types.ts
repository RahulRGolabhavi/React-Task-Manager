export enum TaskStatus {
  ToDo = 'To Do',
  InProgress = 'In Progress',
  Done = 'Done',
}

export interface Comment {
  id: string;
  text: string;
  timestamp: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  comments: Comment[];
  createdAt: string;
  dueDate?: string;
}

export type SortBy = 'title' | 'createdAt' | 'dueDate';
export type SortOrder = 'asc' | 'desc';
