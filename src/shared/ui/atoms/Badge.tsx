import type { ComponentChildren } from 'preact';

type BadgeProps = {
  children: ComponentChildren;
  tone?: 'slate' | 'emerald' | 'amber' | 'rose';
};

const toneClass = {
  slate: 'border-slate-200 bg-slate-50 text-slate-600',
  emerald: 'border-slate-200 bg-slate-50 text-slate-600',
  amber: 'border-slate-200 bg-slate-50 text-slate-600',
  rose: 'border-slate-900 bg-slate-950 text-white',
};

export function Badge({ children, tone = 'slate' }: BadgeProps) {
  return (
    <span class={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${toneClass[tone]}`}>
      {children}
    </span>
  );
}
