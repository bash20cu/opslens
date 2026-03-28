interface SpinnerProps {
  label: string;
}

export function Spinner({ label }: SpinnerProps) {
  return (
    <div className="inline-flex items-center gap-3 text-sm font-medium text-slate-700">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-teal-700/20 border-t-teal-700" />
      <span>{label}</span>
    </div>
  );
}
