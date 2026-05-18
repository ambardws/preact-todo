import { LayoutDashboard, ListChecks, Sparkles } from 'lucide-preact';
import { TodoBoard } from '../features/todo/presentation/TodoBoard';

export function App() {
  return (
    <main class="min-h-screen bg-[#f6f7f9] text-slate-950">
      <div class="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-5 sm:px-6 lg:px-8">
        <header class="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-[0_18px_50px_rgba(15,23,42,0.06)] sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div class="flex items-center gap-3">
            <div class="grid size-11 place-items-center rounded-xl bg-slate-950 text-white shadow-sm">
              <ListChecks size={23} strokeWidth={2.2} />
            </div>
            <div>
              <p class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Work Operating Desk</p>
              <h1 class="text-2xl font-semibold tracking-normal text-slate-950 sm:text-3xl">Todo Management</h1>
            </div>
          </div>
          <nav class="flex items-center gap-1 rounded-xl bg-slate-100 p-1">
            <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-white px-3 text-sm font-semibold text-slate-950 shadow-sm">
              <LayoutDashboard size={16} />
              Board
            </button>
            <button class="inline-flex h-10 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-slate-500 transition hover:bg-white hover:text-slate-950">
              <Sparkles size={16} />
              Focus
            </button>
          </nav>
        </header>

        <TodoBoard />
      </div>
    </main>
  );
}
