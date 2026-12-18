import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Inbox } from "lucide-react";
import Button from "../../components/common/Button";
import UploadCard from "../../components/upload/UploadCard";
import PreviewModal from "../../components/upload/PreviewModal";
import EditUploadModal from "../../components/upload/EditUploadModal";
import DeleteConfirmModal from "../../components/upload/DeleteConfirmModal";
import useStudent from "../../hooks/useStudent";

export default function MyUploadsPage() {
  const { uploads, editUpload, removeUpload } = useStudent();
  const navigate = useNavigate();
  const [preview, setPreview] = useState(null);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="bg-white rounded-3xl shadow-xl p-8">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-100 mb-6 flex-wrap">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">My Uploads</h1>
            <p className="text-sm text-slate-500">
              Preview, edit title/file, or delete any document you have submitted.
            </p>
          </div>
          <Button onClick={() => navigate("/")}><Plus size={14} /> Upload New File</Button>
        </div>

        {uploads.length === 0 ? (
          <div className="text-center py-14 text-slate-500">
            <Inbox size={40} className="mx-auto mb-3 text-slate-300" />
            No uploads yet.
          </div>
        ) : (
          <div className="space-y-4">
            {uploads.map((u) => (
              <UploadCard
                key={u.id}
                upload={u}
                onPreview={() => setPreview(u)}
                onEdit={() => setEditing(u)}
                onDelete={() => setDeleting(u)}
              />
            ))}
          </div>
        )}
      </div>

      {preview && <PreviewModal upload={preview} onClose={() => setPreview(null)} />}
      {editing && (
        <EditUploadModal
          upload={editing}
          onSave={(changes) => editUpload(editing, changes)}
          onClose={() => setEditing(null)}
        />
      )}
      {deleting && (
  <DeleteConfirmModal
    upload={deleting}
    onConfirm={() => removeUpload(deleting)}
    onClose={() => setDeleting(null)}
  />
)}
      
    </div>
  );
}