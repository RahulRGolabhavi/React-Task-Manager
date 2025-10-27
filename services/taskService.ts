import { Task, TaskStatus, Comment } from '../types';

let tasks: Task[] = [
  { 
    id: '1', 
    title: 'Setup project structure', 
    description: 'Initialize React project with TypeScript and Tailwind CSS.', 
    status: TaskStatus.Done, 
    comments: [], 
    createdAt: new Date(Date.now() - 3 * 86400000).toISOString(),
    dueDate: new Date(Date.now() - 2 * 86400000).toISOString()
  },
  { 
    id: '2', 
    title: 'Build UI components', 
    description: 'Create reusable components for tasks, forms, and modals.', 
    status: TaskStatus.InProgress, 
    comments: [{id: 'c1', text: 'This is taking longer than expected.', timestamp: new Date(Date.now() - 86400000).toISOString() }],
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
  },
  { 
    id: '3', 
    title: 'Implement state management', 
    description: 'Use React hooks to manage application state for tasks.', 
    status: TaskStatus.ToDo, 
    comments: [],
    createdAt: new Date(Date.now() - 1 * 86400000).toISOString(),
    dueDate: new Date(Date.now() + 5 * 86400000).toISOString()
  },
  { 
    id: '4', 
    title: 'Connect to backend API', 
    description: 'Integrate the frontend with the Flask backend APIs.', 
    status: TaskStatus.ToDo, 
    comments: [],
    createdAt: new Date().toISOString(),
  },
];

const simulateDelay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const getTasks = async (): Promise<Task[]> => {
  await simulateDelay(500);
  return [...tasks];
};

export const createTask = async (taskData: Omit<Task, 'id' | 'comments' | 'createdAt'>): Promise<Task> => {
  await simulateDelay(300);
  const newTask: Task = {
    id: new Date().getTime().toString(),
    ...taskData,
    comments: [],
    createdAt: new Date().toISOString(),
  };
  tasks.push(newTask);
  return newTask;
};

export const updateTask = async (id: string, taskData: Partial<Omit<Task, 'id' | 'comments' | 'createdAt'>>): Promise<Task> => {
  await simulateDelay(300);
  const taskIndex = tasks.findIndex(task => task.id === id);
  if (taskIndex === -1) {
    throw new Error('Task not found');
  }
  tasks[taskIndex] = { ...tasks[taskIndex], ...taskData };
  return tasks[taskIndex];
};

export const deleteTask = async (id: string): Promise<void> => {
  await simulateDelay(300);
  const initialLength = tasks.length;
  tasks = tasks.filter(task => task.id !== id);
  if (tasks.length === initialLength) {
    throw new Error('Task not found');
  }
};

export const addComment = async (taskId: string, text: string): Promise<Comment> => {
  await simulateDelay(200);
  const task = tasks.find(t => t.id === taskId);
  if (!task) {
    throw new Error('Task not found');
  }
  const newComment: Comment = {
    id: `c${new Date().getTime()}`,
    text,
    timestamp: new Date().toISOString(),
  };
  task.comments.push(newComment);
  return newComment;
};
