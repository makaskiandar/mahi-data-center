import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import VerificationModal from "../components/profile/VerificationModal";
import useStudent from "../hooks/useStudent";

export default function StudentLayout() {
  const { student, saveStudent, verificationOpen, openVerification, closeVerification } = useStudent();

  // first visit: ask for the profile
  useEffect(() => {
    if (!student) openVerification();
  }, []); // eslint-disable-line

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-blue-100">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />

      {verificationOpen && (
        <VerificationModal
          key={student?.rollNo || "new"}
          initial={student}
          onSave={saveStudent}
          onClose={closeVerification}
        />
      )}
    </div>
  );
}