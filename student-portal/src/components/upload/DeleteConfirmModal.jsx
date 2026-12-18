import { Trash2 } from "lucide-react";
import Modal from "../common/Modal";
import Button from "../common/Button";

export default function DeleteConfirmModal({ upload, onConfirm, onClose }) {
  return (
    <Modal title="Delete upload?" subtitle="This can't be undone"
      icon={<Trash2 size={20} />} onClose={onClose} maxWidth="max-w-md">
      <p className="text-sm text-slate-600 mt-2">
        <b>{upload.title}</b> will be permanently removed.
      </p>
      <div className="flex justify-end gap-3 pt-6">
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button variant="danger" onClick={async () => { await onConfirm(); onClose(); }}>
          Delete
        </Button>
      </div>
    </Modal>
  );
}