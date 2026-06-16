import { Routes, Route } from "react-router";
import { Toaster } from "@/components/ui/sonner";
import Home from "./pages/Home";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import StudentDashboard from "./pages/StudentDashboard";
import StudentCourses from "./pages/StudentCourses";
import StudentProgress from "./pages/StudentProgress";
import FacultyDashboard from "./pages/FacultyDashboard";
import FacultyUpload from "./pages/FacultyUpload";
import FacultyAnalytics from "./pages/FacultyAnalytics";
import FacultyContent from "./pages/FacultyContent";
import FacultyAnnouncements from "./pages/FacultyAnnouncements";
import VideoPlayer from "./pages/VideoPlayer";
import Notes from "./pages/Notes";
import Announcements from "./pages/Announcements";
import Contact from "./pages/Contact";
import Guestbook from "./pages/Guestbook";
import AdminPanel from "./pages/AdminPanel";
import AIChat from "./pages/AIChat";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<StudentDashboard />} />
        <Route path="/courses" element={<StudentCourses />} />
        <Route path="/progress" element={<StudentProgress />} />
        <Route path="/lecture/:id" element={<VideoPlayer />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/announcements" element={<Announcements />} />
        <Route path="/faculty" element={<FacultyDashboard />} />
        <Route path="/faculty/upload" element={<FacultyUpload />} />
        <Route path="/faculty/analytics" element={<FacultyAnalytics />} />
        <Route path="/faculty/content" element={<FacultyContent />} />
        <Route path="/faculty/announcements" element={<FacultyAnnouncements />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/guestbook" element={<Guestbook />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/ai-chat" element={<AIChat />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#0B1120",
            border: "1px solid #1E293B",
            color: "#F8FAFC",
          },
        }}
      />
    </>
  );
}
