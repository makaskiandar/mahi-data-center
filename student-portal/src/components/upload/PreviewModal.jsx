import { Eye, Download } from "lucide-react";
import Modal from "../common/Modal";
import { getExtension, isImage } from "../../utils/fileHelpers";

export default function PreviewModal({ upload, onClose }) {
  
  const ext = getExtension(upload.fileName);
const url = upload.url;
  return (
    <Modal title={upload.title} subtitle={upload.fileName} icon={<Eye size={20} />}
      onClose={onClose} maxWidth="max-w-4xl">
      {isImage(upload.fileName) ? (
        <img src={url} alt={upload.title} className="max-h-[70vh] mx-auto rounded-xl" />
      ) : ext === "pdf" ? (
        <iframe src={url} title={upload.title} className="w-full h-[70vh] rounded-xl border" />
      ) : ext === "txt" ? (
        <iframe src={url} title={upload.title} className="w-full h-[60vh] rounded-xl border bg-white" />
      ) : (
        <div className="text-center py-12">
          <p className="text-slate-600 mb-4">Preview isn't available for .{ext} files.</p>
          <a href={upload.downloadUrl} download={upload.fileName}
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold">
            <Download size={14} /> Download file
          </a>
        </div>
      )}
    </Modal>
  );
}