export default function Button({ children, isLoading, className = "", ...props }) {
  return (
    <button
      {...props}
      disabled={isLoading || props.disabled}
      className={`w-full inline-flex items-center justify-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] disabled:opacity-60 disabled:cursor-not-allowed transition-colors text-white text-sm font-medium px-4 py-2.5 rounded-xl ${className}`}
    >
      {isLoading && (
        <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
      )}
      {children}
    </button>
  );
}
