import { useNavigate, useLocation } from "react-router";
import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Bell,
  LogOut,
  GraduationCap,
  Video,
  FileText,
  Upload,
  Users,
  MessageSquare,
  Brain,
  Shield,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";

interface SidebarProps {
  role: "student" | "faculty" | "admin";
}

const studentLinks = [
  { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "/courses", label: "My Courses", icon: BookOpen },
  { path: "/progress", label: "Progress", icon: BarChart3 },
  { path: "/notes", label: "Notes", icon: FileText },
  { path: "/announcements", label: "Announcements", icon: Bell },
];

const facultyLinks = [
  { path: "/faculty", label: "Dashboard", icon: LayoutDashboard },
  { path: "/faculty/upload", label: "Upload", icon: Upload },
  { path: "/faculty/analytics", label: "Analytics", icon: Users },
  { path: "/faculty/content", label: "My Content", icon: Video },
  { path: "/faculty/announcements", label: "Announcements", icon: Bell },
];

const adminLinks = [
  { path: "/admin", label: "Dashboard", icon: Shield },
  { path: "/faculty/analytics", label: "Analytics", icon: BarChart3 },
  { path: "/faculty/content", label: "Content", icon: Video },
  { path: "/announcements", label: "Announcements", icon: Bell },
];

export default function Sidebar({ role }: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  const links = role === "student" ? studentLinks : role === "faculty" ? facultyLinks : adminLinks;

  return (
    <aside
      className={`fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-[#1E293B] bg-[#0B1120] transition-all duration-300 ${collapsed ? "w-16" : "w-64"}`}
    >
      {/* Logo */}
      <div className="flex h-16 items-center justify-between border-b border-[#1E293B] px-4">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A3AEC]">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold text-[#F8FAFC]">EduPortal</span>
          </div>
        )}
        {collapsed && (
          <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A3AEC]">
            <GraduationCap className="h-5 w-5 text-white" />
          </div>
        )}
      </div>

      {/* Nav Links */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.path;
          return (
            <button
              key={link.path}
              onClick={() => navigate(link.path)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all ${
                isActive
                  ? "bg-[#0A3AEC]/10 text-[#3B82F6]"
                  : "text-[#94A3B8] hover:bg-[#111D32] hover:text-[#F8FAFC]"
              }`}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {!collapsed && <span>{link.label}</span>}
            </button>
          );
        })}

        {/* Common Links */}
        <div className="mt-4 border-t border-[#1E293B] pt-4">
          <button
            onClick={() => navigate("/ai-chat")}
            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all ${
              location.pathname === "/ai-chat"
                ? "bg-[#0A3AEC]/10 text-[#3B82F6]"
                : "text-[#94A3B8] hover:bg-[#111D32] hover:text-[#F8FAFC]"
            }`}
          >
            <Brain className="h-5 w-5 shrink-0" />
            {!collapsed && <span>AI Assistant</span>}
          </button>
          <button
            onClick={() => navigate("/contact")}
            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all ${
              location.pathname === "/contact"
                ? "bg-[#0A3AEC]/10 text-[#3B82F6]"
                : "text-[#94A3B8] hover:bg-[#111D32] hover:text-[#F8FAFC]"
            }`}
          >
            <MessageSquare className="h-5 w-5 shrink-0" />
            {!collapsed && <span>Contact</span>}
          </button>
        </div>
      </nav>

      {/* User Profile */}
      <div className="border-t border-[#1E293B] p-3">
        {!collapsed ? (
          <div className="flex items-center gap-3 rounded-lg bg-[#111D32] p-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0A3AEC] text-xs font-bold text-white">
              {user?.name?.charAt(0) ?? "U"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="truncate text-xs font-medium text-[#F8FAFC]">{user?.name ?? "User"}</p>
              <p className="truncate text-[10px] text-[#475569] capitalize">{role}</p>
            </div>
            <button
              onClick={logout}
              className="text-[#475569] transition-colors hover:text-[#EF4444]"
              title="Logout"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={logout}
            className="mx-auto flex h-8 w-8 items-center justify-center rounded-lg text-[#475569] transition-colors hover:bg-[#111D32] hover:text-[#EF4444]"
            title="Logout"
          >
            <LogOut className="h-4 w-4" />
          </button>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="mt-2 flex w-full items-center justify-center rounded-lg py-1 text-[#475569] transition-colors hover:bg-[#111D32] hover:text-[#94A3B8]"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>
    </aside>
  );
}
