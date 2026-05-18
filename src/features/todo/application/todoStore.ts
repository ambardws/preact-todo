import { computed, signal } from '@preact/signals';
import type { Todo, TodoDraft, TodoPriority, TodoStatus } from '../domain/Todo';
import { createTodo, moveTodo, updatePriority } from '../domain/todoRules';

const initialTodos: Todo[] = [
  {
    id: 'task-1',
    title: 'Review weekly backlog',
    description: 'Prioritize work items and remove tasks that no longer matter.',
    status: 'todo',
    priority: 'high',
    dueDate: '2026-05-20',
    project: 'Operations',
  },
  {
    id: 'task-2',
    title: 'Design onboarding checklist',
    description: 'Create a compact flow for new team members and collect owner feedback.',
    status: 'in-progress',
    priority: 'medium',
    dueDate: '2026-05-23',
    project: 'People',
  },
  {
    id: 'task-3',
    title: 'Publish dashboard notes',
    description: 'Summarize metric changes and link the action items from the dashboard.',
    status: 'done',
    priority: 'low',
    dueDate: '2026-05-17',
    project: 'Reporting',
  },
];

export const todos = signal<Todo[]>(initialTodos);
export const searchQuery = signal('');
export const selectedPriority = signal<TodoPriority | 'all'>('all');

export const visibleTodos = computed(() => {
  const query = searchQuery.value.trim().toLowerCase();

  return todos.value.filter((todo) => {
    const matchesSearch =
      query.length === 0 ||
      todo.title.toLowerCase().includes(query) ||
      todo.description.toLowerCase().includes(query) ||
      todo.project.toLowerCase().includes(query);
    const matchesPriority = selectedPriority.value === 'all' || todo.priority === selectedPriority.value;

    return matchesSearch && matchesPriority;
  });
});

export const todoMetrics = computed(() => {
  const total = todos.value.length;
  const done = todos.value.filter((todo) => todo.status === 'done').length;
  const inProgress = todos.value.filter((todo) => todo.status === 'in-progress').length;
  const highPriority = todos.value.filter((todo) => todo.priority === 'high').length;

  return {
    total,
    done,
    inProgress,
    highPriority,
    completionRate: total === 0 ? 0 : Math.round((done / total) * 100),
  };
});

export function addTodo(draft: TodoDraft) {
  todos.value = [createTodo(draft), ...todos.value];
}

export function removeTodo(id: string) {
  todos.value = todos.value.filter((todo) => todo.id !== id);
}

export function changeTodoStatus(id: string, status: TodoStatus) {
  todos.value = todos.value.map((todo) => (todo.id === id ? moveTodo(todo, status) : todo));
}

export function changeTodoPriority(id: string, priority: TodoPriority) {
  todos.value = todos.value.map((todo) => (todo.id === id ? updatePriority(todo, priority) : todo));
}
