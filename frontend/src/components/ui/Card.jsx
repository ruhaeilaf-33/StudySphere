export default function Card({ className = "", children, ...props }) {
  return (
    <div
      {...props}
      className={`bg-[#1E293B]/60 border border-[#27324A] rounded-2xl p-5 ${className}`}
    >
      {children}
    </div>
  );
}
