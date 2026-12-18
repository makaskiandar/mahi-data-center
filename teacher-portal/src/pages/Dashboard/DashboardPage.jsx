import { useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { GraduationCap, FileText, Landmark, HardDrive, SearchX } from "lucide-react";
import StatCard from "../../components/StatCard/StatCard";
import SearchFilterBar from "../../components/SearchFilterBar/SearchFilterBar";
import StudentCard from "../../components/StudentCard/StudentCard";
import PreviewModal from "../../components/PreviewModal/PreviewModal";
import Loader from "../../components/Loader/Loader";
import Button from "../../components/Button/Button";
import { formatTotalSize } from "../../utils/fileHelpers";

export default function DashboardPage() {
  const { students, loading, error, reload } = useOutletContext();
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("all");
  const [preview, setPreview] = useState(null);

  const departments = useMemo(
    () => [...new Set(students.map((s) => s.department).filter(Boolean))].sort(),
    [students]
  );

  const stats = useMemo(() => {
    const files = students.flatMap((s) => s.uploads);
    return {
      students: students.length,
      files: files.length,
      departments: departments.length,
      bytes: files.reduce((sum, f) => sum + (f.size || 0), 0),
    };
  }, [students, departments]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return students.filter((s) => {
      if (department !== "all" && s.department !== department) return false;
      if (!q) return true;
      const haystack = [s.name, s.rollNo, s.email, s.section, ...s.uploads.map((u) => u.title)]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [students, search, department]);

  if (loading) return <Loader text="Loading submissions..." />;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      {error && (
        <div className="flex items-center justify-between gap-4 bg-rose-50 border border-rose-200 text-rose-700 rounded-2xl px-5 py-4 text-sm font-medium">
          {error}
          <Button variant="secondary" onClick={reload}>Retry</Button>
        </div>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={<GraduationCap size={26} />} label="Students" value={stats.students} tone="blue" />
        <StatCard icon={<FileText size={26} />} label="Total Files" value={stats.files} tone="indigo" />
        <StatCard icon={<Landmark size={26} />} label="Departments" value={stats.departments} tone="emerald" />
        <StatCard icon={<HardDrive size={26} />} label="Total Size" value={formatTotalSize(stats.bytes)} tone="amber" />
      </div>

      <SearchFilterBar
        search={search}
        onSearch={setSearch}
        department={department}
        onDepartment={setDepartment}
        departments={departments}
      />

      {filtered.length === 0 ? (
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 py-16 text-center text-slate-500">
          <SearchX size={40} className="mx-auto mb-3 text-slate-300" />
          No students found.
        </div>
      ) : (
        <div className="space-y-6">
          {filtered.map((s) => (
            <StudentCard key={s.id} student={s} onPreview={setPreview} />
          ))}
        </div>
      )}

      {preview && <PreviewModal upload={preview} onClose={() => setPreview(null)} />}
    </div>
  );
}