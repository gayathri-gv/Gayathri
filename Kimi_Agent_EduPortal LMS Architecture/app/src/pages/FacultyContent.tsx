import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "framer-motion";
import {
  Video,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  Search,
  Plus,
  Clock,
  Play,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import Sidebar from "@/components/dashboard/Sidebar";
import { trpc } from "@/providers/trpc";

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function FacultyContent() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const utils = trpc.useUtils();

  const { data: myCourses } = trpc.course.facultyCourses.useQuery(undefined, { retry: false });
  const [selectedCourse, setSelectedCourse] = useState<number | undefined>(myCourses?.[0]?.id);

  const { data: lectures, isLoading } = trpc.lecture.listByCourse.useQuery(
    { courseId: selectedCourse ?? 1 },
    { enabled: !!selectedCourse }
  );

  const deleteMutation = trpc.lecture.delete.useMutation({
    onSuccess: () => {
      toast.success("Lecture deleted");
      utils.lecture.listByCourse.invalidate();
    },
  });

  const updateMutation = trpc.lecture.update.useMutation({
    onSuccess: () => {
      toast.success("Lecture updated");
      utils.lecture.listByCourse.invalidate();
    },
  });

  const filteredLectures = lectures?.filter((l) =>
    l.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-[#050A14]">
      <Sidebar role="faculty" />
      <main className="ml-64 flex-1 p-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#F8FAFC]">My Content</h1>
            <p className="mt-1 text-sm text-[#94A3B8]">Manage your lectures and materials</p>
          </div>
          <Button
            className="bg-[#0A3AEC] text-white hover:bg-[#1D4ED8]"
            onClick={() => navigate("/faculty/upload")}
          >
            <Plus className="mr-2 h-4 w-4" />
            Add New
          </Button>
        </div>

        {/* Course Filter */}
        <div className="mb-4 flex flex-wrap gap-2">
          {myCourses?.map((c) => (
            <Button
              key={c.id}
              variant={selectedCourse === c.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCourse(c.id)}
              className={selectedCourse === c.id
                ? "bg-[#0A3AEC] text-white hover:bg-[#1D4ED8]"
                : "border-[#1E293B] bg-[#0B1120] text-[#94A3B8]"
              }
            >
              {c.code}
            </Button>
          ))}
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#475569]" />
            <Input
              placeholder="Search lectures..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border-[#1E293B] bg-[#0B1120] pl-10 text-[#F8FAFC] placeholder:text-[#475569]"
            />
          </div>
        </div>

        {/* Lectures Table */}
        <div className="rounded-xl border border-[#1E293B] bg-[#0B1120] overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#1E293B] bg-[#111D32]">
                <th className="px-4 py-3 text-left text-xs font-medium text-[#94A3B8]">Lecture</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#94A3B8]">Unit</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#94A3B8]">Duration</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#94A3B8]">Views</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#94A3B8]">Status</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-[#94A3B8]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredLectures?.map((lecture, i) => (
                <motion.tr
                  key={lecture.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-[#1E293B]/50 transition-colors hover:bg-[#111D32]/50"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0A3AEC]/10">
                        <Play className="h-4 w-4 text-[#0A3AEC]" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[#F8FAFC]">{lecture.title}</p>
                        <p className="text-xs text-[#475569]">{lecture.description?.slice(0, 50)}...</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-[#94A3B8]">{lecture.unit}</td>
                  <td className="px-4 py-3 text-sm text-[#94A3B8]">{formatTime(lecture.duration ?? 0)}</td>
                  <td className="px-4 py-3 text-sm text-[#94A3B8]">{lecture.viewCount ?? 0}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                      lecture.status === "published"
                        ? "bg-[#10B981]/10 text-[#10B981]"
                        : "bg-[#F59E0B]/10 text-[#F59E0B]"
                    }`}>
                      {lecture.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => navigate(`/lecture/${lecture.id}`)}
                        className="rounded p-1 text-[#475569] transition-colors hover:bg-[#111D32] hover:text-[#3B82F6]"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() =>
                          updateMutation.mutate({
                            id: lecture.id,
                            status: lecture.status === "published" ? "draft" : "published",
                          })
                        }
                        className="rounded p-1 text-[#475569] transition-colors hover:bg-[#111D32] hover:text-[#F59E0B]"
                      >
                        {lecture.status === "published" ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                      <button
                        onClick={() => {
                          if (confirm("Delete this lecture?")) {
                            deleteMutation.mutate({ id: lecture.id });
                          }
                        }}
                        className="rounded p-1 text-[#475569] transition-colors hover:bg-[#111D32] hover:text-[#EF4444]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
