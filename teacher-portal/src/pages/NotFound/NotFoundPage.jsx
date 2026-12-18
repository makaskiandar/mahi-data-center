import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-blue-50 text-center p-4">
      <h1 className="text-5xl font-extrabold text-slate-900">404</h1>
      <p className="text-slate-500">This page doesn't exist.</p>
      <Link to="/" className="text-blue-600 font-semibold hover:underline">Go to dashboard</Link>
    </div>
  );
}