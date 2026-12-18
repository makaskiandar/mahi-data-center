import { UserPlus } from "lucide-react";
import ProfileCard from "../../components/profile/ProfileCard";
import Button from "../../components/common/Button";
import useStudent from "../../hooks/useStudent";

export default function ProfilePage() {
  const { student, openVerification } = useStudent();

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      {student ? (
        <ProfileCard student={student} onEdit={openVerification} />
      ) : (
        <div className="bg-white rounded-3xl shadow-xl p-12 text-center">
          <h1 className="text-xl font-bold text-slate-900">No profile yet</h1>
          <p className="text-sm text-slate-500 mt-2 mb-6">
            Create your student profile to start uploading.
          </p>
          <Button onClick={openVerification}><UserPlus size={14} /> Create profile</Button>
        </div>
      )}
    </div>
  );
}