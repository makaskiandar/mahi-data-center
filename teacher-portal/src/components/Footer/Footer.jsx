export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-5">
      <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-slate-500">
        <p>© {new Date().getFullYear()} Mahi Data Center. All rights reserved.</p>
        <p>Teacher Review Portal</p>
      </div>
    </footer>
  );
}