import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router";
import { motion } from "framer-motion";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  SkipBack,
  SkipForward,
  Bookmark,
  CheckCircle,
  ChevronLeft,
  Clock,
  Eye,
  User,
  Calendar,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import Sidebar from "@/components/dashboard/Sidebar";
import { trpc } from "@/providers/trpc";

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function VideoPlayer() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const lectureId = parseInt(id ?? "0");
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [showBookmarkForm, setShowBookmarkForm] = useState(false);
  const [bookmarkLabel, setBookmarkLabel] = useState("");
  const videoRef = useRef<HTMLVideoElement>(null);

  const { data: lecture } = trpc.lecture.getById.useQuery({ id: lectureId });
  const { data: course } = trpc.course.getById.useQuery(
    { id: lecture?.courseId ?? 0 },
    { enabled: !!lecture?.courseId }
  );
  const { data: lectures } = trpc.lecture.listByCourse.useQuery(
    { courseId: lecture?.courseId ?? 0 },
    { enabled: !!lecture?.courseId }
  );
  const { data: progressData } = trpc.lecture.myProgress.useQuery(
    { lectureId },
    { retry: false }
  );

  const utils = trpc.useUtils();
  const progressMutation = trpc.progress.update.useMutation();
  const completeMutation = trpc.lecture.markComplete.useMutation({
    onSuccess: () => {
      toast.success("Lecture marked as completed!");
      utils.lecture.myProgress.invalidate();
    },
  });
  const bookmarkMutation = trpc.bookmark.create.useMutation({
    onSuccess: () => {
      toast.success("Bookmark saved!");
      setShowBookmarkForm(false);
      setBookmarkLabel("");
    },
  });

  useEffect(() => {
    if (progressData?.lastPosition && videoRef.current) {
      videoRef.current.currentTime = progressData.lastPosition;
      setCurrentTime(progressData.lastPosition);
    }
  }, [progressData]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const time = videoRef.current.currentTime;
      setCurrentTime(time);
      if (Math.floor(time) % 10 === 0) {
        progressMutation.mutate({
          lectureId,
          lastPosition: Math.floor(time),
          watchTime: Math.floor(time),
        });
      }
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vol = parseFloat(e.target.value);
    setVolume(vol);
    if (videoRef.current) {
      videoRef.current.volume = vol;
    }
  };

  const addBookmark = () => {
    bookmarkMutation.mutate({
      lectureId,
      timestamp: Math.floor(currentTime),
      label: bookmarkLabel || `Bookmark at ${formatTime(currentTime)}`,
    });
  };

  const markComplete = () => {
    completeMutation.mutate({ lectureId });
  };

  return (
    <div className="flex min-h-screen bg-[#050A14]">
      <Sidebar role="student" />
      <main className="ml-64 flex-1 p-8">
        {/* Back Button */}
        <button
          onClick={() => navigate("/courses")}
          className="mb-4 flex items-center gap-2 text-sm text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Courses
        </button>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Player */}
          <div className="lg:col-span-2">
            <div className="relative aspect-video overflow-hidden rounded-xl border border-[#1E293B] bg-black">
              {lecture?.videoUrl ? (
                <video
                  ref={videoRef}
                  src={lecture.videoUrl}
                  className="h-full w-full"
                  onTimeUpdate={handleTimeUpdate}
                  onLoadedMetadata={() => setDuration(videoRef.current?.duration ?? lecture.duration ?? 0)}
                  onEnded={() => setIsPlaying(false)}
                />
              ) : (
                <iframe
                  src={lecture?.videoUrl ?? "https://www.youtube.com/embed/dQw4w9WgXcQ"}
                  className="h-full w-full"
                  allowFullScreen
                  title={lecture?.title ?? "Video"}
                />
              )}

              {/* Custom Controls Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                {/* Progress Bar */}
                <input
                  type="range"
                  min={0}
                  max={duration || lecture?.duration || 100}
                  value={currentTime}
                  onChange={handleSeek}
                  className="mb-2 h-1 w-full cursor-pointer appearance-none rounded-full bg-white/20 accent-[#0A3AEC]"
                />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <button onClick={togglePlay} className="text-white hover:text-[#3B82F6]">
                      {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                    </button>
                    <button
                      onClick={() => {
                        if (videoRef.current) {
                          videoRef.current.currentTime = Math.max(0, currentTime - 10);
                        }
                      }}
                      className="text-white hover:text-[#3B82F6]"
                    >
                      <SkipBack className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => {
                        if (videoRef.current) {
                          videoRef.current.currentTime = currentTime + 10;
                        }
                      }}
                      className="text-white hover:text-[#3B82F6]"
                    >
                      <SkipForward className="h-4 w-4" />
                    </button>
                    <span className="text-xs text-white/80">
                      {formatTime(currentTime)} / {formatTime(duration || lecture?.duration || 0)}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => {
                        if (videoRef.current) {
                          videoRef.current.muted = !videoRef.current.muted;
                        }
                      }}
                      className="text-white hover:text-[#3B82F6]"
                    >
                      {volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    </button>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.1}
                      value={volume}
                      onChange={handleVolume}
                      className="h-1 w-20 cursor-pointer accent-[#0A3AEC]"
                    />
                    <button
                      onClick={() => {
                        const el = document.querySelector("video, iframe");
                        if (el) {
                          (el as HTMLElement).requestFullscreen?.();
                        }
                      }}
                      className="text-white hover:text-[#3B82F6]"
                    >
                      <Maximize className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Lecture Info */}
            <div className="mt-4">
              <h1 className="text-xl font-bold text-[#F8FAFC]">{lecture?.title ?? "Loading..."}</h1>
              <p className="mt-2 text-sm text-[#94A3B8]">{lecture?.description}</p>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[#475569]">
                <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{formatTime(lecture?.duration ?? 0)}</span>
                <span className="flex items-center gap-1"><Eye className="h-3 w-3" />{lecture?.viewCount ?? 0} views</span>
                <span className="flex items-center gap-1"><User className="h-3 w-3" />{course?.faculty?.name ?? "Faculty"}</span>
                <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{lecture?.createdAt ? new Date(lecture.createdAt).toLocaleDateString() : ""}</span>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 flex gap-3">
                <Button
                  className="bg-[#10B981] text-white hover:bg-[#059669]"
                  onClick={markComplete}
                  disabled={completeMutation.isPending || !!progressData?.completed}
                >
                  <CheckCircle className="mr-2 h-4 w-4" />
                  {progressData?.completed ? "Completed" : "Mark as Completed"}
                </Button>
                <Button
                  variant="outline"
                  className="border-[#1E293B] text-[#F8FAFC] hover:bg-[#111D32]"
                  onClick={() => setShowBookmarkForm(!showBookmarkForm)}
                >
                  <Bookmark className="mr-2 h-4 w-4" />
                  Bookmark
                </Button>
              </div>

              {showBookmarkForm && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-3 flex gap-2"
                >
                  <Input
                    placeholder="Bookmark label..."
                    value={bookmarkLabel}
                    onChange={(e) => setBookmarkLabel(e.target.value)}
                    className="border-[#1E293B] bg-[#0B1120] text-[#F8FAFC]"
                  />
                  <Button
                    className="bg-[#0A3AEC] text-white hover:bg-[#1D4ED8]"
                    onClick={addBookmark}
                    disabled={bookmarkMutation.isPending}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </motion.div>
              )}
            </div>
          </div>

          {/* Playlist Sidebar */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-[#F8FAFC]">Course Content</h3>
            <div className="space-y-2 max-h-[70vh] overflow-y-auto scrollbar-thin pr-1">
              {lectures?.map((l, i) => (
                <button
                  key={l.id}
                  onClick={() => navigate(`/lecture/${l.id}`)}
                  className={`flex w-full items-start gap-3 rounded-lg p-3 text-left transition-all ${
                    l.id === lectureId
                      ? "border border-[#0A3AEC]/30 bg-[#0A3AEC]/10"
                      : "border border-transparent hover:bg-[#111D32]"
                  }`}
                >
                  <span className="mt-0.5 text-xs text-[#475569]">{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <p className={`truncate text-sm ${l.id === lectureId ? "font-medium text-[#3B82F6]" : "text-[#F8FAFC]"}`}>
                      {l.title}
                    </p>
                    <div className="mt-1 flex items-center gap-2 text-[10px] text-[#475569]">
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{formatTime(l.duration ?? 0)}</span>
                      <span>{l.unit}</span>
                    </div>
                  </div>
                  {l.id === lectureId && <Play className="mt-1 h-4 w-4 shrink-0 text-[#0A3AEC]" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
