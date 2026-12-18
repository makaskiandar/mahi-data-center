import { useRef, useState } from "react";
import { Pencil, FileUp } from "lucide-react";
import Modal from "../common/Modal";
import Button from "../common/Button";
import { validateFile } from "../../utils/fileHelpers";

export default function EditUploadModal({ upload, onSave, onClose }) {
  const [title, setTitle] = useState(upload.title);
  const [newFile, setNewFile] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const fileRef = useRef(null);

  const pick = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const problem = validateFile(file);
    if (problem) return setError(problem);
    setError("");
    setNewFile(file);
  };

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    await onSave({ title: title.trim() || upload.title, file: newFile });
    onClose();
  };

  return (
    <Modal title="Edit Upload" subtitle="Change the title or replace the file"
      icon={<Pencil size={20} />} onClose={onClose}>
      <form onSubmit={submit} className="space-y-4 mt-2">
        <label className="block text-xs font-semibold text-slate-700">
          Title
          <input value={title} onChange={(e) => setTitle(e.target.value)} required
            className="w-full mt-1.5 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </label>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm">
          <p className="text-slate-500 text-xs mb-1">Current file</p>
          <p className="font-medium text-slate-900">{newFile ? newFile.name : upload.fileName}</p>
          {newFile && <p className="text-xs text-emerald-600 mt-1">New file selected</p>}
          <Button type="button" variant="outline" className="mt-3" onClick={() => fileRef.current.click()}>
            <FileUp size={14} /> Replace file
          </Button>
          <input ref={fileRef} type="file" hidden onChange={pick} />
        </div>

        {error && <p className="text-sm text-rose-600">{error}</p>}

        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit" disabled={saving}>{saving ? "Saving..." : "Save changes"}</Button>
        </div>
      </form>
    </Modal>
  );
}