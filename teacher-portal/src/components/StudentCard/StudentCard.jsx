import Avatar from "../Avatar/Avatar";
import FileRow from "../FileRow/FileRow";

const Tag = ({ children }) => (
  <span className="text-xs font-medium text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
    {children}
  </span>
);

export default function StudentCard({ student, onPreview }) {
  const count = student.uploads.length;

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="flex items-center justify-between gap-4 px-7 py-6 bg-slate-50/60 border-b border-slate-100 flex-wrap">
        <div className="flex items-center gap-4">
          <Avatar src={student.photo} size={56} />
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h3 className="text-lg font-bold text-slate-900">{student.name}</h3>
              <span className="text-xs font-bold text-white bg-blue-600 px-3 py-1 rounded-full">
                Roll: {student.rollNo}
              </span>
            </div>
            <p className="text-sm text-slate-500 mt-0.5">{student.email}</p>
            <div className="flex gap-2 mt-2 flex-wrap">
              <Tag>{student.department}</Tag>
              <Tag>{student.section}</Tag>
              <Tag>{student.semester}</Tag>
            </div>
          </div>
        </div>
        <span className="text-xs font-bold text-blue-700 bg-blue-50 border border-blue-100 px-4 py-2 rounded-full">
          {count} {count === 1 ? "Document" : "Documents"}
        </span>
      </div>

      <div className="p-6">
        {count === 0 ? (
          <p className="text-sm text-slate-400 text-center py-4">No documents uploaded yet.</p>
        ) : (
          <div className="grid lg:grid-cols-2 gap-4">
            {student.uploads.map((u) => (
              <FileRow key={u.id} upload={u} onPreview={() => onPreview(u)} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}