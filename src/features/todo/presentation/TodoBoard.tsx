import { Search } from 'lucide-preact';
import { selectedPriority, searchQuery, todoMetrics, visibleTodos } from '../application/todoStore';
import { todoStatuses } from '../domain/Todo';
import { TodoColumn } from './components/TodoColumn';
import { TodoComposer } from './components/TodoComposer';
import { MetricsStrip } from './components/MetricsStrip';

export function TodoBoard() {
  const metrics = todoMetrics.value;

  return (
    <section class="grid flex-1 gap-5 py-5 lg:grid-cols-[340px_1fr]">
      <aside class="flex flex-col gap-4">
        <MetricsStrip metrics={metrics} />
        <TodoComposer />
      </aside>

      <div class="flex min-w-0 flex-col gap-4">
        <div class="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_16px_40px_rgba(15,23,42,0.05)] md:flex-row md:items-center">
          <label class="relative min-w-0 flex-1">
            <Search class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              class="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-slate-900 focus:bg-white focus:ring-4 focus:ring-slate-100"
              onInput={(event) => {
                searchQuery.value = event.currentTarget.value;
              }}
              placeholder="Search task, note, or project"
              type="search"
              value={searchQuery.value}
            />
          </label>
          <select
            class="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 outline-none transition focus:border-slate-900 focus:ring-4 focus:ring-slate-100"
            onChange={(event) => {
              selectedPriority.value = event.currentTarget.value as typeof selectedPriority.value;
            }}
            value={selectedPriority.value}
          >
            <option value="all">All priorities</option>
            <option value="high">High priority</option>
            <option value="medium">Medium priority</option>
            <option value="low">Low priority</option>
          </select>
        </div>

        <div class="grid min-h-[560px] gap-4 xl:grid-cols-3">
          {todoStatuses.map((status) => (
            <TodoColumn key={status} status={status} todos={visibleTodos.value.filter((todo) => todo.status === status)} />
          ))}
        </div>
      </div>
    </section>
  );
}
