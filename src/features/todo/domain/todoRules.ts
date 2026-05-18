import type { Todo, TodoDraft, TodoPriority, TodoStatus } from './Todo';

export function createTodo(draft: TodoDraft): Todo {
  return {
    ...draft,
    id: crypto.randomUUID(),
    title: draft.title.trim(),
    description: draft.description.trim(),
    project: draft.project.trim(),
  };
}

export function canCreateTodo(draft: TodoDraft): boolean {
  return draft.title.trim().length >= 3 && draft.project.trim().length >= 2;
}

export function moveTodo(todo: Todo, status: TodoStatus): Todo {
  return {
    ...todo,
    status,
  };
}

export function updatePriority(todo: Todo, priority: TodoPriority): Todo {
  return {
    ...todo,
    priority,
  };
}
