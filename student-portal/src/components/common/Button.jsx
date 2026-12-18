const variants = {
  primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-600/25",
  secondary: "bg-slate-100 text-slate-700 hover:bg-slate-200",
  outline: "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50",
  danger: "bg-rose-500 text-white hover:bg-rose-600",
  ghost: "bg-blue-50 text-blue-700 hover:bg-blue-100",
};

export default function Button({
  variant = "primary", className = "", children, ...props
}) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}