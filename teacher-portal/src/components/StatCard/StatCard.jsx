const tones = {
  blue: "bg-blue-50 text-blue-600",
  indigo: "bg-indigo-50 text-indigo-600",
  emerald: "bg-emerald-50 text-emerald-600",
  amber: "bg-amber-50 text-amber-600",
};

export default function StatCard({ icon, label, value, tone = "blue" }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 flex items-center gap-4">
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${tones[tone]}`}>
        {icon}
      </div>
      <div>
        <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">{label}</p>
        <p className="text-3xl font-extrabold text-slate-900 leading-tight">{value}</p>
      </div>
    </div>
  );
}