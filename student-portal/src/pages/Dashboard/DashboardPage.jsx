import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CloudUpload, ShieldCheck, UserCheck } from "lucide-react";
import DropZone from "../../components/upload/DropZone";
import Button from "../../components/common/Button";
import useStudent from "../../hooks/useStudent";
import { removeExtension } from "../../utils/fileHelpers";

export default function DashboardPage() {
  const { student, addUpload, openVerification } = useStudent();
  const [uploading, setUploading] = useState(false);
  const navigate = useNavigate();

 const handleFile = async (file) => {
  setUploading(true);
  try {
    await addUpload(file, removeExtension(file.name));
    navigate("/uploads");
  } catch {
    alert("Upload failed. Please try again.");
  } finally {
    setUploading(false);
  }
};

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-8 py-6 border-b border-slate-100 flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="bg-blue-50 text-blue-600 p-3 rounded-xl"><CloudUpload size={22} /></div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Upload Your File</h1>
              <p className="text-sm text-slate-500">Upload any PDF or document file (Max 10MB)</p>
            </div>
          </div>
          <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full">
            <ShieldCheck size={14} /> Max Size: 10 MB
          </span>
        </div>

        <div className="p-8">
          {!student && (
            <div className="mb-6 flex items-center justify-between gap-4 bg-amber-50 border border-amber-200 rounded-2xl px-5 py-4 flex-wrap">
              <p className="text-sm text-amber-800 font-medium">
                Complete your student profile before uploading.
              </p>
              <Button onClick={openVerification}><UserCheck size={14} /> Create profile</Button>
            </div>
          )}
          <DropZone onFile={handleFile} disabled={!student} uploading={uploading} />
        </div>
      </div>
    </div>
  );
}