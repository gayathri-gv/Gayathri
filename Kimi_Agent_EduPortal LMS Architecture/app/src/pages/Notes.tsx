import { useState } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Download,
  Search,
  Filter,
  BookOpen,
  Eye,
  Tag,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import Sidebar from "@/components/dashboard/Sidebar";
import { trpc } from "@/providers/trpc";

export default function Notes() {
  const [search, setSearch] = useState("");
  const [selectedCourse, setSelectedCourse] = useState<number | null>(null);
  const { data: courses } = trpc.course.list.useQuery();
  const { data: notes, isLoading } = trpc.notes.listByCourse.useQuery(
    { courseId: selectedCourse ?? (courses?.[0]?.id ?? 1) },
    { enabled: !!courses && courses.length > 0 }
  );

  const downloadMutation = trpc.notes.recordDownload.useMutation();

  const handleDownload = (noteId: number) => {
    downloadMutation.mutate({ id: noteId });
    toast.success("Download started!");
  };

  const filteredNotes = notes?.filter((n) =>
    n.title.toLowerCase().includes(search.toLowerCase()) ||
    n.unit.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-[#050A14]">
      <Sidebar role="student" />
      <main className="ml-64 flex-1 p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#F8FAFC]">Study Notes</h1>
          <p className="mt-1 text-sm text-[#94A3B8]">Downloadable notes and reference materials</p>
        </div>

        {/* Course Filter */}
        <div className="mb-6 flex flex-wrap gap-2">
          <Button
            variant={selectedCourse === null ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCourse(null)}
            className={selectedCourse === null
              ? "bg-[#0A3AEC] text-white hover:bg-[#1D4ED8]"
              : "border-[#1E293B] bg-[#0B1120] text-[#94A3B8]"
            }
          >
            All Courses
          </Button>
          {courses?.slice(0, 6).map((c) => (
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
              placeholder="Search notes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border-[#1E293B] bg-[#0B1120] pl-10 text-[#F8FAFC] placeholder:text-[#475569]"
            />
          </div>
        </div>

        {/* Notes Grid */}
        {isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-48 w-full bg-[#111D32]" />
            ))}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredNotes?.map((note, i) => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="group rounded-xl border border-[#1E293B] bg-[#0B1120] p-5 transition-all hover:border-[#3B82F6]"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EF4444]/10">
                    <FileText className="h-5 w-5 text-[#EF4444]" />
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-[#94A3B8] hover:text-[#0A3AEC]"
                    onClick={() => handleDownload(note.id)}
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
                <h3 className="mb-1 text-sm font-semibold text-[#F8FAFC]">{note.title}</h3>
                <p className="mb-3 line-clamp-2 text-xs text-[#94A3B8]">{note.description}</p>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-[#111D32] px-2 py-0.5 text-[10px] text-[#94A3B8]">
                    {note.unit}
                  </span>
                  {note.tags?.split(",").map((tag) => (
                    <span key={tag} className="flex items-center gap-1 rounded bg-[#0A3AEC]/10 px-2 py-0.5 text-[10px] text-[#3B82F6]">
                      <Tag className="h-2 w-2" />
                      {tag.trim()}
                    </span>
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between text-[10px] text-[#475569]">
                  <span className="flex items-center gap-1">
                    <Download className="h-3 w-3" />
                    {note.downloadCount ?? 0} downloads
                  </span>
                  <span>{new Date(note.createdAt).toLocaleDateString()}</span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
