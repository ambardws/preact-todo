import { ArrowLeft, ArrowRight, CalendarDays, Trash2 } from 'lucide-preact';
import { IconButton } from '../../../../shared/ui/atoms/IconButton';
import { Badge } from '../../../../shared/ui/atoms/Badge';
import { changeTodoPriority, changeTodoStatus, removeTodo } from '../../application/todoStore';
import type { Todo, TodoPriority, TodoStatus } from '../../domain/Todo';
import { priorityLabel } from '../../domain/Todo';

type TodoCardProps = {
  todo: Todo;
};

const nextStatus: Record<TodoStatus, TodoStatus | null> = {
  todo: 'in-progress',
  'in-progress': 'done',
  done: null,
};

const previousStatus: Record<TodoStatus, TodoStatus | null> = {
  todo: null,
  'in-progress': 'todo',
  done: 'in-progress',
};

const priorityTone: Record<TodoPriority, 'emerald' | 'amber' | 'rose'> = {
  low: 'emerald',
  medium: 'amber',
  high: 'rose',
};

export function TodoCard({ todo }: TodoCardProps) {
  const canMovePrevious = previousStatus[todo.status] !== null;
  const canMoveNext = nextStatus[todo.status] !== null;

  return (
    <article class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_18px_45px_rgba(15,23,42,0.08)]">
      <div class="mb-3 flex items-start justify-between gap-3">
        <div class="min-w-0">
          <div class="mb-2 flex flex-wrap gap-2">
            <Badge tone={priorityTone[todo.priority]}>{priorityLabel[todo.priority]}</Badge>
            <Badge>{todo.project}</Badge>
          </div>
          <h3 class="break-words text-base font-semibold leading-snug text-slate-950">{todo.title}</h3>
        </div>
        <IconButton label="Delete task" onClick={() => removeTodo(todo.id)} tone="danger">
          <Trash2 size={17} />
        </IconButton>
      </div>

      <p class="mb-4 line-clamp-3 text-sm leading-6 text-slate-600">{todo.description || 'No description provided.'}</p>

      <div class="mb-4 flex items-center gap-2 text-sm font-medium text-slate-500">
        <CalendarDays size={16} />
        <time dateTime={todo.dueDate}>{todo.dueDate}</time>
      </div>

      <div class="flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
        <div class="flex gap-2">
          <IconButton
            disabled={!canMovePrevious}
            label="Move task backward"
            onClick={() => {
              const status = previousStatus[todo.status];
              if (status) changeTodoStatus(todo.id, status);
            }}
          >
            <ArrowLeft size={17} />
          </IconButton>
          <IconButton
            disabled={!canMoveNext}
            label="Move task forward"
            onClick={() => {
              const status = nextStatus[todo.status];
              if (status) changeTodoStatus(todo.id, status);
            }}
            tone="success"
          >
            <ArrowRight size={17} />
          </IconButton>
        </div>
        <select
          aria-label="Change priority"
          class="h-9 rounded-xl border border-slate-200 bg-white px-2 text-xs font-semibold text-slate-700 outline-none transition focus:border-slate-900 focus:ring-4 focus:ring-slate-100"
          onChange={(event) => changeTodoPriority(todo.id, event.currentTarget.value as TodoPriority)}
          value={todo.priority}
        >
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>
    </article>
  );
}
