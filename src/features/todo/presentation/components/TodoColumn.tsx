import type { Todo, TodoStatus } from '../../domain/Todo';
import { statusLabel } from '../../domain/Todo';
import { TodoCard } from './TodoCard';

type TodoColumnProps = {
  status: TodoStatus;
  todos: Todo[];
};

const columnAccent: Record<TodoStatus, string> = {
  todo: 'bg-slate-400',
  'in-progress': 'bg-slate-950',
  done: 'bg-emerald-600',
};

export function TodoColumn({ status, todos }: TodoColumnProps) {
  return (
    <section class="flex min-h-[360px] flex-col rounded-2xl border border-slate-200 bg-white/70 shadow-[0_16px_40px_rgba(15,23,42,0.05)]">
      <header class="flex items-center justify-between border-b border-slate-200 px-4 py-3.5">
        <div class="flex items-center gap-2">
          <span class={`block size-2.5 rounded-full ${columnAccent[status]}`} />
          <h2 class="text-sm font-semibold text-slate-950">{statusLabel[status]}</h2>
        </div>
        <span class="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">{todos.length}</span>
      </header>

      <div class="grid flex-1 content-start gap-3 p-3">
        {todos.length === 0 ? (
          <div class="grid min-h-40 place-items-center rounded-xl border border-dashed border-slate-200 bg-slate-50 text-center text-sm font-medium text-slate-400">
            No tasks
          </div>
        ) : (
          todos.map((todo) => <TodoCard key={todo.id} todo={todo} />)
        )}
      </div>
    </section>
  );
}
