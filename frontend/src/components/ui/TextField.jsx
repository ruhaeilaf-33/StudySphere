export default function TextField({ label, error, className = "", ...inputProps }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-[#CBD5E1]">{label}</span>
      <input
        {...inputProps}
        className={`mt-1.5 w-full rounded-xl bg-[#1E293B] border ${
          error ? "border-red-500/60" : "border-[#27324A]"
        } px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#64748B] outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 transition-colors ${className}`}
      />
      {error && <span className="text-xs text-red-400 mt-1 block">{error}</span>}
    </label>
  );
}
