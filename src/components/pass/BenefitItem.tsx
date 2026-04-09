interface BenefitItemProps {
  icon: string;
  title: string;
  description: string;
  locked?: boolean;
}

export default function BenefitItem({ icon, title, description, locked = false }: BenefitItemProps) {
  return (
    <div className={`flex items-start gap-3.5 p-4 rounded-xl border transition-all duration-200 ${
      locked
        ? 'border-white/5 bg-bg-secondary opacity-50'
        : 'border-accent-blue/15 bg-accent-blue/5 hover:bg-accent-blue/8 hover:border-accent-blue/25'
    }`}>
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0 ${
        locked ? 'bg-white/5' : 'bg-accent-blue/10'
      }`}>
        {locked ? '🔒' : icon}
      </div>
      <div>
        <div className="flex items-center gap-2 mb-0.5">
          <p className="text-sm font-semibold text-white">{title}</p>
          {!locked && (
            <svg className="w-3.5 h-3.5 text-accent-green flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )}
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
