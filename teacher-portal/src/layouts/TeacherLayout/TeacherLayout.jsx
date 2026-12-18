import { Outlet } from "react-router-dom";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import useSubmissions from "../../hooks/useSubmissions";

export default function TeacherLayout() {
  const submissions = useSubmissions();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-blue-100">
      <Header onRefresh={submissions.reload} refreshing={submissions.refreshing} />
      <main className="flex-1">
        <Outlet context={submissions} />
      </main>
      <Footer />
    </div>
  );
}