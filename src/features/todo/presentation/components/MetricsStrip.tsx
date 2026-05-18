import { CheckCircle2, Flame, Gauge, ListTodo } from 'lucide-preact';

type MetricsStripProps = {
  metrics: {
    total: number;
    done: number;
    inProgress: number;
    highPriority: number;
    completionRate: number;
  };
};

export function MetricsStrip({ metrics }: MetricsStripProps) {
  const cards = [
    { label: 'Total', value: metrics.total, icon: ListTodo },
    { label: 'Active', value: metrics.inProgress, icon: Gauge },
    { label: 'Done', value: `${metrics.completionRate}%`, icon: CheckCircle2 },
    { label: 'Urgent', value: metrics.highPriority, icon: Flame },
  ];

  return (
    <div class="grid grid-cols-2 gap-3">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <article class="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_16px_40px_rgba(15,23,42,0.05)]" key={card.label}>
            <div class="mb-3 grid size-9 place-items-center rounded-xl bg-slate-100 text-slate-700">
              <Icon size={18} />
            </div>
            <p class="text-2xl font-semibold text-slate-950">{card.value}</p>
            <p class="text-sm font-medium text-slate-500">{card.label}</p>
          </article>
        );
      })}
    </div>
  );
}
