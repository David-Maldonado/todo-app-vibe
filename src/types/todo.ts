export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  tags?: string[];
  createdAt: number;
  completedAt?: number;
}