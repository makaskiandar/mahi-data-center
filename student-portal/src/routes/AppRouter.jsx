import { createBrowserRouter, RouterProvider } from "react-router-dom";
import StudentLayout from "../layouts/StudentLayout";
import DashboardPage from "../pages/Dashboard/DashboardPage";
import MyUploadsPage from "../pages/MyUploads/MyUploadsPage";
import ProfilePage from "../pages/Profile/ProfilePage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <StudentLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "uploads", element: <MyUploadsPage /> },
      { path: "profile", element: <ProfilePage /> },
    ],
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}