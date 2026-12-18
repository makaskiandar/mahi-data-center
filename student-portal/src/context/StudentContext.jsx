import { createContext, useCallback, useEffect, useState } from "react";
import {
  getStoredRoll, fetchStudentByRoll, saveStudent as saveStudentRemote, clearStudent,
} from "../services/studentService";
import {
  getUploads, saveUpload, updateUpload, deleteUpload,
} from "../services/uploadService";

export const StudentContext = createContext(null);

export function StudentProvider({ children }) {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploads, setUploads] = useState([]);
  const [verificationOpen, setVerificationOpen] = useState(false);

  // restore the student from Appwrite on first load
  useEffect(() => {
    const roll = getStoredRoll();
    if (!roll) {
      setLoading(false);
      return;
    }
    fetchStudentByRoll(roll)
      .then(setStudent)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  // load this student's uploads whenever the student changes
  useEffect(() => {
    if (!student) {
      setUploads([]);
      return;
    }
    getUploads(student.rollNo).then(setUploads).catch(() => setUploads([]));
  }, [student]);

  const saveStudent = useCallback(async (data) => {
    const saved = await saveStudentRemote(data);
    setStudent(saved);
  }, []);

  const switchStudent = useCallback(() => {
    clearStudent();
    setStudent(null);
    setVerificationOpen(true);
  }, []);

  const addUpload = useCallback(
    async (file, title) => {
      const record = await saveUpload({ file, title, student });
      setUploads((prev) => [record, ...prev]);
    },
    [student]
  );

  const editUpload = useCallback(async (record, changes) => {
    const updated = await updateUpload(record, changes);
    setUploads((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
  }, []);

  const removeUpload = useCallback(async (record) => {
    await deleteUpload(record);
    setUploads((prev) => prev.filter((u) => u.id !== record.id));
  }, []);

  return (
    <StudentContext.Provider
      value={{
        student, loading, uploads, saveStudent, switchStudent,
        addUpload, editUpload, removeUpload,
        verificationOpen,
        openVerification: () => setVerificationOpen(true),
        closeVerification: () => setVerificationOpen(false),
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}