import type { ComponentChildren } from 'preact';

type IconButtonProps = {
  label: string;
  children: ComponentChildren;
  onClick?: () => void;
  tone?: 'neutral' | 'danger' | 'success';
  disabled?: boolean;
};

const toneClass = {
  neutral: 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950',
  danger: 'border-slate-200 bg-white text-slate-500 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700',
  success: 'border-slate-900 bg-slate-950 text-white hover:bg-slate-800',
};

export function IconButton({ label, children, onClick, tone = 'neutral', disabled = false }: IconButtonProps) {
  return (
    <button
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      class={`grid size-9 shrink-0 place-items-center rounded-xl border transition ${toneClass[tone]} disabled:opacity-40`}
      type="button"
    >
      {children}
    </button>
  );
}
