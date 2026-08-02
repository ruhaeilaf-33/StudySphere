export default function EmptyState({ icon: Icon, title, subtitle, action }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6">
      {Icon && (
        <div className="w-12 h-12 rounded-2xl bg-[#1E293B] border border-[#27324A] flex items-center justify-center mb-4">
          <Icon size={20} className="text-[#64748B]" strokeWidth={1.75} />
        </div>
      )}
      <h3 className="text-[#F8FAFC] font-medium text-sm">{title}</h3>
      {subtitle && <p className="text-xs text-[#64748B] mt-1.5 max-w-xs">{subtitle}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
