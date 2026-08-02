import Card from "../ui/Card";

export default function StatCard({ icon: Icon, label, value, sublabel, accent = "#7C3AED" }) {
  return (
    <Card className="flex items-start justify-between">
      <div>
        <p className="text-xs text-[#64748B]">{label}</p>
        <p className="font-mono text-2xl font-semibold text-[#F8FAFC] mt-2">{value}</p>
        {sublabel && <p className="text-xs text-[#94A3B8] mt-1">{sublabel}</p>}
      </div>
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
        style={{ background: `${accent}1A`, border: `1px solid ${accent}33` }}
      >
        <Icon size={16} style={{ color: accent }} strokeWidth={1.75} />
      </div>
    </Card>
  );
}
