import { useState } from "react";
import { motion } from "framer-motion";
import {
  Upload,
  Video,
  FileText,
  Image,
  X,
  CheckCircle,
  Link as LinkIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import Sidebar from "@/components/dashboard/Sidebar";
import { trpc } from "@/providers/trpc";

type UploadType = "video" | "notes";

export default function FacultyUpload() {
  const [uploadType, setUploadType] = useState<UploadType>("video");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [unit, setUnit] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [duration, setDuration] = useState("");
  const [pdfUrl, setPdfUrl] = useState("");
  const [tags, setTags] = useState("");
  const [selectedCourse, setSelectedCourse] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data: courses } = trpc.course.list.useQuery();
  const utils = trpc.useUtils();

  const lectureMutation = trpc.lecture.create.useMutation({
    onSuccess: () => {
      toast.success("Lecture uploaded successfully!");
      utils.lecture.listByCourse.invalidate();
      resetForm();
    },
  });

  const notesMutation = trpc.notes.create.useMutation({
    onSuccess: () => {
      toast.success("Notes uploaded successfully!");
      utils.notes.listByCourse.invalidate();
      resetForm();
    },
  });

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setUnit("");
    setVideoUrl("");
    setThumbnail("");
    setDuration("");
    setPdfUrl("");
    setTags("");
    setIsSubmitting(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (uploadType === "video") {
      lectureMutation.mutate({
        courseId: selectedCourse,
        title,
        description,
        unit,
        videoUrl,
        thumbnail,
        duration: parseInt(duration) || 0,
      });
    } else {
      notesMutation.mutate({
        courseId: selectedCourse,
        title,
        description,
        pdfUrl,
        unit,
        tags,
      });
    }
  };

  return (
    <div className="flex min-h-screen bg-[#050A14]">
      <Sidebar role="faculty" />
      <main className="ml-64 flex-1 p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#F8FAFC]">Upload Content</h1>
          <p className="mt-1 text-sm text-[#94A3B8]">Add new lectures or study materials</p>
        </div>

        {/* Type Toggle */}
        <div className="mb-6 flex gap-2">
          <Button
            variant={uploadType === "video" ? "default" : "outline"}
            onClick={() => setUploadType("video")}
            className={uploadType === "video"
              ? "bg-[#0A3AEC] text-white hover:bg-[#1D4ED8]"
              : "border-[#1E293B] bg-[#0B1120] text-[#94A3B8]"
            }
          >
            <Video className="mr-2 h-4 w-4" />
            Video Lecture
          </Button>
          <Button
            variant={uploadType === "notes" ? "default" : "outline"}
            onClick={() => setUploadType("notes")}
            className={uploadType === "notes"
              ? "bg-[#0A3AEC] text-white hover:bg-[#1D4ED8]"
              : "border-[#1E293B] bg-[#0B1120] text-[#94A3B8]"
            }
          >
            <FileText className="mr-2 h-4 w-4" />
            Study Notes
          </Button>
        </div>

        {/* Upload Form */}
        <motion.form
          key={uploadType}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit}
          className="max-w-2xl space-y-6 rounded-xl border border-[#1E293B] bg-[#0B1120] p-6"
        >
          {/* Course Selection */}
          <div>
            <label className="mb-2 block text-sm font-medium text-[#F8FAFC]">Course</label>
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(parseInt(e.target.value))}
              className="w-full rounded-lg border border-[#1E293B] bg-[#111D32] px-3 py-2.5 text-sm text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none"
            >
              {courses?.map((c) => (
                <option key={c.id} value={c.id}>{c.code} - {c.title}</option>
              ))}
            </select>
          </div>

          {/* Title */}
          <div>
            <label className="mb-2 block text-sm font-medium text-[#F8FAFC]">Title</label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter title..."
              required
              className="border-[#1E293B] bg-[#111D32] text-[#F8FAFC] placeholder:text-[#475569]"
            />
          </div>

          {/* Description */}
          <div>
            <label className="mb-2 block text-sm font-medium text-[#F8FAFC]">Description</label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter description..."
              rows={3}
              className="border-[#1E293B] bg-[#111D32] text-[#F8FAFC] placeholder:text-[#475569]"
            />
          </div>

          {/* Unit */}
          <div>
            <label className="mb-2 block text-sm font-medium text-[#F8FAFC]">Unit</label>
            <Input
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              placeholder="e.g., Unit 1: Introduction"
              required
              className="border-[#1E293B] bg-[#111D32] text-[#F8FAFC] placeholder:text-[#475569]"
            />
          </div>

          {uploadType === "video" ? (
            <>
              {/* Video URL */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#F8FAFC]">Video URL</label>
                <div className="relative">
                  <LinkIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#475569]" />
                  <Input
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    placeholder="Paste video URL or embed link..."
                    className="border-[#1E293B] bg-[#111D32] pl-10 text-[#F8FAFC] placeholder:text-[#475569]"
                  />
                </div>
              </div>

              {/* Thumbnail */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#F8FAFC]">Thumbnail URL</label>
                <div className="relative">
                  <Image className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#475569]" />
                  <Input
                    value={thumbnail}
                    onChange={(e) => setThumbnail(e.target.value)}
                    placeholder="Paste thumbnail image URL..."
                    className="border-[#1E293B] bg-[#111D32] pl-10 text-[#F8FAFC] placeholder:text-[#475569]"
                  />
                </div>
              </div>

              {/* Duration */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#F8FAFC]">Duration (seconds)</label>
                <Input
                  type="number"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="e.g., 1800"
                  className="border-[#1E293B] bg-[#111D32] text-[#F8FAFC] placeholder:text-[#475569]"
                />
              </div>
            </>
          ) : (
            <>
              {/* PDF URL */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#F8FAFC]">PDF URL</label>
                <div className="relative">
                  <LinkIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#475569]" />
                  <Input
                    value={pdfUrl}
                    onChange={(e) => setPdfUrl(e.target.value)}
                    placeholder="Paste PDF URL..."
                    required
                    className="border-[#1E293B] bg-[#111D32] pl-10 text-[#F8FAFC] placeholder:text-[#475569]"
                  />
                </div>
              </div>

              {/* Tags */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#F8FAFC]">Tags (comma-separated)</label>
                <Input
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  placeholder="e.g., arrays, complexity, reference"
                  className="border-[#1E293B] bg-[#111D32] text-[#F8FAFC] placeholder:text-[#475569]"
                />
              </div>
            </>
          )}

          {/* Submit */}
          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-[#0A3AEC] text-white hover:bg-[#1D4ED8]"
            >
              {isSubmitting ? (
                <>
                  <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Uploading...
                </>
              ) : (
                <>
                  <Upload className="mr-2 h-4 w-4" />
                  Publish
                </>
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={resetForm}
              className="border-[#1E293B] text-[#F8FAFC] hover:bg-[#111D32]"
            >
              <X className="mr-2 h-4 w-4" />
              Clear
            </Button>
          </div>
        </motion.form>
      </main>
    </div>
  );
}
