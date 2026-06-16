import { useState } from "react";
import { motion } from "framer-motion";
import {
  Bell,
  Megaphone,
  Plus,
  Send,
  Trash2,
  AlertTriangle,
  BookOpen,
  MessageSquare,
  X,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import Sidebar from "@/components/dashboard/Sidebar";
import { trpc } from "@/providers/trpc";

export default function FacultyAnnouncements() {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [type, setType] = useState<"general" | "lecture" | "assignment" | "urgent">("general");
  const [selectedCourse, setSelectedCourse] = useState<number | undefined>();

  const { data: announcements } = trpc.announcement.list.useQuery({});
  const { data: courses } = trpc.course.list.useQuery();
  const utils = trpc.useUtils();

  const createMutation = trpc.announcement.create.useMutation({
    onSuccess: () => {
      toast.success("Announcement published!");
      utils.announcement.list.invalidate();
      setShowForm(false);
      setTitle("");
      setContent("");
    },
  });

  const deleteMutation = trpc.announcement.delete.useMutation({
    onSuccess: () => {
      toast.success("Announcement deleted");
      utils.announcement.list.invalidate();
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate({
      title,
      content,
      type,
      courseId: selectedCourse,
    });
  };

  const typeConfig: Record<string, { icon: typeof Bell; color: string; bg: string; label: string }> = {
    urgent: { icon: AlertTriangle, color: "text-[#EF4444]", bg: "bg-[#EF4444]/10", label: "Urgent" },
    assignment: { icon: BookOpen, color: "text-[#F59E0B]", bg: "bg-[#F59E0B]/10", label: "Assignment" },
    lecture: { icon: Megaphone, color: "text-[#8B5CF6]", bg: "bg-[#8B5CF6]/10", label: "Lecture" },
    general: { icon: MessageSquare, color: "text-[#3B82F6]", bg: "bg-[#3B82F6]/10", label: "General" },
  };

  return (
    <div className="flex min-h-screen bg-[#050A14]">
      <Sidebar role="faculty" />
      <main className="ml-64 flex-1 p-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#F8FAFC]">Announcements</h1>
            <p className="mt-1 text-sm text-[#94A3B8]">Create and manage announcements</p>
          </div>
          <Button
            className="bg-[#0A3AEC] text-white hover:bg-[#1D4ED8]"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? <X className="mr-2 h-4 w-4" /> : <Plus className="mr-2 h-4 w-4" />}
            {showForm ? "Cancel" : "New Announcement"}
          </Button>
        </div>

        {/* Create Form */}
        {showForm && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            onSubmit={handleSubmit}
            className="mb-8 max-w-2xl space-y-4 rounded-xl border border-[#1E293B] bg-[#0B1120] p-6"
          >
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Announcement title..."
              required
              className="border-[#1E293B] bg-[#111D32] text-[#F8FAFC]"
            />
            <Textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Announcement content..."
              rows={4}
              required
              className="border-[#1E293B] bg-[#111D32] text-[#F8FAFC]"
            />
            <div className="flex gap-3">
              <select
                value={type}
                onChange={(e) => setType(e.target.value as typeof type)}
                className="rounded-lg border border-[#1E293B] bg-[#111D32] px-3 py-2 text-sm text-[#F8FAFC]"
              >
                <option value="general">General</option>
                <option value="lecture">Lecture</option>
                <option value="assignment">Assignment</option>
                <option value="urgent">Urgent</option>
              </select>
              <select
                value={selectedCourse ?? ""}
                onChange={(e) => setSelectedCourse(e.target.value ? parseInt(e.target.value) : undefined)}
                className="rounded-lg border border-[#1E293B] bg-[#111D32] px-3 py-2 text-sm text-[#F8FAFC]"
              >
                <option value="">All Courses</option>
                {courses?.map((c) => (
                  <option key={c.id} value={c.id}>{c.code}</option>
                ))}
              </select>
            </div>
            <Button
              type="submit"
              disabled={createMutation.isPending}
              className="bg-[#0A3AEC] text-white hover:bg-[#1D4ED8]"
            >
              <Send className="mr-2 h-4 w-4" />
              Publish
            </Button>
          </motion.form>
        )}

        {/* Announcements List */}
        <div className="space-y-4">
          {announcements?.map((a, i) => {
            const config = typeConfig[a.type ?? "general"] ?? typeConfig.general;
            const Icon = config.icon;
            return (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="rounded-xl border border-[#1E293B] bg-[#0B1120] p-5"
              >
                <div className="flex items-start gap-4">
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${config.bg}`}>
                    <Icon className={`h-5 w-5 ${config.color}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-[#F8FAFC]">{a.title}</h3>
                      <button
                        onClick={() => {
                          if (confirm("Delete this announcement?")) {
                            deleteMutation.mutate({ id: a.id });
                          }
                        }}
                        className="text-[#475569] transition-colors hover:text-[#EF4444]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-1 text-sm text-[#94A3B8]">{a.content}</p>
                    <div className="mt-3 flex items-center gap-3 text-[10px] text-[#475569]">
                      <span className={`rounded px-2 py-0.5 ${config.bg} ${config.color}`}>
                        {config.label}
                      </span>
                      {a.courseTitle && (
                        <span className="rounded bg-[#111D32] px-2 py-0.5">{a.courseTitle}</span>
                      )}
                      <span>{new Date(a.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
