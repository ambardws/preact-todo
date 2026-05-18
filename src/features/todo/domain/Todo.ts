export type TodoStatus = 'todo' | 'in-progress' | 'done';
export type TodoPriority = 'low' | 'medium' | 'high';

export type Todo = {
  id: string;
  title: string;
  description: string;
  status: TodoStatus;
  priority: TodoPriority;
  dueDate: string;
  project: string;
};

export type TodoDraft = Omit<Todo, 'id'>;

export const todoStatuses: TodoStatus[] = ['todo', 'in-progress', 'done'];
export const todoPriorities: TodoPriority[] = ['low', 'medium', 'high'];

export const statusLabel: Record<TodoStatus, string> = {
  todo: 'Todo',
  'in-progress': 'In Progress',
  done: 'Done',
};

export const priorityLabel: Record<TodoPriority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
};
