import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { GraduationCap, LogIn } from "lucide-react";
import Button from "../../components/Button/Button";
import useAuth from "../../hooks/useAuth";

const inputClass =
  "w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";

export default function LoginPage() {
  const { teacher, loading, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!loading && teacher) return <Navigate to="/" replace />;

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(email.trim(), password);
      navigate("/", { replace: true });
    } catch {
      setError("Invalid email or password.");
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-center py-10 px-6">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center mb-4">
            <GraduationCap size={28} />
          </div>
          <h1 className="text-2xl font-extrabold">Mahi Data Center</h1>
          <p className="text-sm text-blue-100 mt-1">Teacher &amp; Faculty Review Portal</p>
        </div>

        <form onSubmit={submit} className="p-8 space-y-5">
          <label className="block text-xs font-bold text-slate-700">
            Teacher Email
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter teacher email"
              className={`${inputClass} mt-2`}
            />
          </label>

          <label className="block text-xs font-bold text-slate-700">
            Password
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className={`${inputClass} mt-2`}
            />
          </label>

          {error && <p className="text-sm text-rose-600 font-medium">{error}</p>}

          <Button type="submit" disabled={submitting} className="w-full py-3.5">
            <LogIn size={16} /> {submitting ? "Signing in..." : "Sign In to Teacher Portal"}
          </Button>
        </form>
      </div>
    </div>
  );
}