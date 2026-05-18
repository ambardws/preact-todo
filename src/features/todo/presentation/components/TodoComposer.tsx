import { Plus } from 'lucide-preact';
import { useState } from 'preact/hooks';
import { addTodo } from '../../application/todoStore';
import type { TodoDraft, TodoPriority, TodoStatus } from '../../domain/Todo';
import { canCreateTodo } from '../../domain/todoRules';

const defaultDraft: TodoDraft = {
  title: '',
  description: '',
  status: 'todo',
  priority: 'medium',
  dueDate: new Date().toISOString().slice(0, 10),
  project: '',
};

export function TodoComposer() {
  const [draft, setDraft] = useState<TodoDraft>(defaultDraft);
  const isValid = canCreateTodo(draft);

  function updateDraft(patch: Partial<TodoDraft>) {
    setDraft((current) => ({
      ...current,
      ...patch,
    }));
  }

  function submitTodo(event: Event) {
    event.preventDefault();

    if (!isValid) {
      return;
    }

    addTodo(draft);
    setDraft({
      ...defaultDraft,
      dueDate: draft.dueDate,
    });
  }

  return (
    <form class="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_16px_40px_rgba(15,23,42,0.05)]" onSubmit={submitTodo}>
      <div class="mb-4">
        <h2 class="text-base font-semibold text-slate-950">Create task</h2>
        <p class="mt-1 text-sm text-slate-500">Capture work with clear context.</p>
      </div>

      <div class="grid gap-3">
        <input
          class="h-11 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-slate-900 focus:bg-white focus:ring-4 focus:ring-slate-100"
          onInput={(event) => updateDraft({ title: event.currentTarget.value })}
          placeholder="Task title"
          type="text"
          value={draft.title}
        />
        <textarea
          class="min-h-24 resize-none rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-slate-900 focus:bg-white focus:ring-4 focus:ring-slate-100"
          onInput={(event) => updateDraft({ description: event.currentTarget.value })}
          placeholder="Short task note"
          value={draft.description}
        />
        <div class="grid grid-cols-2 gap-3">
          <input
            class="h-11 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-slate-900 focus:bg-white focus:ring-4 focus:ring-slate-100"
            onInput={(event) => updateDraft({ project: event.currentTarget.value })}
            placeholder="Project"
            type="text"
            value={draft.project}
          />
          <input
            class="h-11 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm outline-none transition focus:border-slate-900 focus:bg-white focus:ring-4 focus:ring-slate-100"
            onInput={(event) => updateDraft({ dueDate: event.currentTarget.value })}
            type="date"
            value={draft.dueDate}
          />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <select
            class="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none transition focus:border-slate-900 focus:ring-4 focus:ring-slate-100"
            onChange={(event) => updateDraft({ status: event.currentTarget.value as TodoStatus })}
            value={draft.status}
          >
            <option value="todo">Todo</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>
          <select
            class="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none transition focus:border-slate-900 focus:ring-4 focus:ring-slate-100"
            onChange={(event) => updateDraft({ priority: event.currentTarget.value as TodoPriority })}
            value={draft.priority}
          >
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
      </div>

      <button
        class="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:bg-slate-300"
        disabled={!isValid}
        type="submit"
      >
        <Plus size={18} />
        Add task
      </button>
    </form>
  );
}
