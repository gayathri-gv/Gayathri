import { useNavigate } from "react-router";
import { motion } from "framer-motion";
import {
  BookOpen,
  MessageSquare,
  ArrowLeft,
  GraduationCap,
  Activity,
} from "lucide-react";
import { trpc } from "@/providers/trpc";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

export default function AdminPanel() {
  const navigate = useNavigate();
  const { data: courses } = trpc.course.list.useQuery();
  const { data: announcements } = trpc.announcement.list.useQuery({});
  const { data: messages } = trpc.message.list.useQuery();

  const stats = [
    { label: "Total Courses", value: courses?.length ?? 0, icon: BookOpen, color: "text-blue-400", bg: "bg-blue-500/10" },
    { label: "Total Lectures", value: courses?.length ?? 0, icon: BookOpen, color: "text-purple-400", bg: "bg-purple-500/10" },
    { label: "Announcements", value: announcements?.length ?? 0, icon: Activity, color: "text-green-400", bg: "bg-green-500/10" },
    { label: "Guestbook Posts", value: messages?.length ?? 0, icon: MessageSquare, color: "text-amber-400", bg: "bg-amber-500/10" },
  ];

  const activityData = [
    { month: "Jan", users: 120, lectures: 45 },
    { month: "Feb", users: 189, lectures: 62 },
    { month: "Mar", users: 256, lectures: 78 },
    { month: "Apr", users: 312, lectures: 95 },
    { month: "May", users: 389, lectures: 112 },
    { month: "Jun", users: 456, lectures: 134 },
  ];

  const courseEngagement = courses?.slice(0, 6).map((c) => ({
    name: c.code,
    students: Math.floor(Math.random() * 200) + 50,
    completion: Math.floor(Math.random() * 40) + 60,
  })) ?? [];

  return (
    <div className="min-h-screen bg-[#050A14]">
      {/* Header */}
      <nav className="border-b border-[#1E293B] bg-[#0B1120]">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A3AEC]">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold text-[#F8FAFC]">EduPortal</span>
            <span className="ml-2 rounded bg-[#EF4444]/10 px-2 py-0.5 text-[10px] text-[#EF4444]">ADMIN</span>
          </div>
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-sm text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-2xl font-bold text-[#F8FAFC]">Admin Dashboard</h1>
          <p className="mt-1 text-sm text-[#94A3B8]">Platform overview and management</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="rounded-xl border border-[#1E293B] bg-[#0B1120] p-5"
              >
                <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-lg ${stat.bg}`}>
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <p className="text-2xl font-bold text-[#F8FAFC]">{stat.value}</p>
                <p className="mt-1 text-xs text-[#94A3B8]">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Growth Chart */}
          <div className="rounded-xl border border-[#1E293B] bg-[#0B1120] p-6">
            <h3 className="mb-4 text-sm font-semibold text-[#F8FAFC]">Platform Growth</h3>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={activityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis dataKey="month" stroke="#475569" fontSize={12} />
                <YAxis stroke="#475569" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "#0B1120",
                    border: "1px solid #1E293B",
                    borderRadius: "8px",
                    color: "#F8FAFC",
                  }}
                />
                <Line type="monotone" dataKey="users" stroke="#0A3AEC" strokeWidth={2} name="Users" />
                <Line type="monotone" dataKey="lectures" stroke="#10B981" strokeWidth={2} name="Lectures" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Course Engagement */}
          <div className="rounded-xl border border-[#1E293B] bg-[#0B1120] p-6">
            <h3 className="mb-4 text-sm font-semibold text-[#F8FAFC]">Course Engagement</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={courseEngagement}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis dataKey="name" stroke="#475569" fontSize={12} />
                <YAxis stroke="#475569" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "#0B1120",
                    border: "1px solid #1E293B",
                    borderRadius: "8px",
                    color: "#F8FAFC",
                  }}
                />
                <Bar dataKey="students" fill="#8B5CF6" radius={[4, 4, 0, 0]} name="Students" />
                <Bar dataKey="completion" fill="#10B981" radius={[4, 4, 0, 0]} name="Completion %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {/* Recent Announcements */}
          <div className="rounded-xl border border-[#1E293B] bg-[#0B1120] p-6">
            <h3 className="mb-4 text-sm font-semibold text-[#F8FAFC]">Recent Announcements</h3>
            <div className="space-y-3">
              {announcements?.slice(0, 5).map((a) => (
                <div key={a.id} className="flex items-center gap-3 rounded-lg bg-[#111D32] p-3">
                  <div className={`h-2 w-2 shrink-0 rounded-full ${
                    a.type === "urgent" ? "bg-[#EF4444]" :
                    a.type === "assignment" ? "bg-[#F59E0B]" : "bg-[#3B82F6]"
                  }`} />
                  <div className="flex-1 min-w-0">
                    <p className="truncate text-sm text-[#F8FAFC]">{a.title}</p>
                    <p className="text-[10px] text-[#475569]">{new Date(a.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Guestbook Messages */}
          <div className="rounded-xl border border-[#1E293B] bg-[#0B1120] p-6">
            <h3 className="mb-4 text-sm font-semibold text-[#F8FAFC]">Recent Guestbook Messages</h3>
            <div className="space-y-3">
              {messages?.slice(0, 5).map((m) => (
                <div key={m.id} className="flex items-center gap-3 rounded-lg bg-[#111D32] p-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0A3AEC]/10 text-xs font-bold text-[#3B82F6]">
                    {m.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="truncate text-sm text-[#F8FAFC]">{m.name}</p>
                    <p className="truncate text-xs text-[#94A3B8]">{m.content}</p>
                  </div>
                  <span className="text-[10px] text-[#475569]">
                    {new Date(m.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
