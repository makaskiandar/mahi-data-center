import { Pencil } from "lucide-react";
import Avatar from "./Avatar";
import Button from "../common/Button";

function Info({ label, value }) {
  return (
    <div className="bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4">
      <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">{label}</p>
      <p className="text-base font-semibold text-slate-900 mt-1">{value}</p>
    </div>
  );
}

export default function ProfileCard({ student, onEdit }) {
  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
      <div className="h-28 bg-gradient-to-r from-blue-600 to-blue-500" />
      <div className="px-8 pb-8">
        <div className="flex items-end justify-between -mt-11 mb-6 flex-wrap gap-3">
          <div className="flex items-end gap-4">
            <div className="rounded-full border-4 border-white shadow">
              <Avatar src={student.photo} size={88} />
            </div>
            <div className="pb-1">
              <h2 className="text-2xl font-bold text-slate-900">{student.name}</h2>
              <p className="text-sm font-semibold text-blue-600">Roll No: {student.rollNo}</p>
            </div>
          </div>
          <Button variant="ghost" onClick={onEdit}>
            <Pencil size={14} /> Edit Profile / Retake Photo
          </Button>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Info label="Email Address" value={student.email} />
          <Info label="Department" value={student.department} />
          <Info label="Section" value={student.section} />
          <Info label="Semester" value={student.semester} />
        </div>
      </div>
    </div>
  );
}