interface OpsLensLogoProps {
  compact?: boolean;
}

export function OpsLensLogo({ compact = false }: OpsLensLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${compact ? '' : 'justify-center'}`}>
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#14b8a6_0%,#0f766e_100%)] text-white shadow-[0_16px_40px_rgba(15,118,110,0.28)]">
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="10" cy="10" r="4.5" />
          <path d="M13.5 13.5 19 19" strokeLinecap="round" />
          <path d="M8.4 11.8V8.8" strokeLinecap="round" />
          <path d="M10.5 11.8V7.2" strokeLinecap="round" />
          <path d="M12.6 11.8V9.6" strokeLinecap="round" />
        </svg>
      </div>

      <div className={compact ? 'hidden sm:block' : ''}>
        <p className="text-lg font-semibold tracking-tight text-slate-900">OpsLens</p>
        <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Operational Insight</p>
      </div>
    </div>
  );
}
