import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "framer-motion";
import {
  Play,
  BookOpen,
  BarChart3,
  Layers,
  GraduationCap,
  Users,
  Video,
  ChevronDown,
  CheckCircle,
  ArrowRight,
  MessageSquare,
  Mail,
  Shield,
  Clock,
  Zap,
  Globe,
  Award,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import GridMetrics from "@/components/landing/GridMetrics";

const features = [
  {
    icon: Video,
    title: "HD Video Lectures",
    description: "Crystal-clear video content with adjustable playback speed and resume capability.",
  },
  {
    icon: BookOpen,
    title: "Downloadable Notes",
    description: "Comprehensive study materials in PDF format, accessible offline anytime.",
  },
  {
    icon: Layers,
    title: "Unit-wise Organization",
    description: "Curriculum structured into logical units for systematic learning progression.",
  },
  {
    icon: BarChart3,
    title: "Progress Tracking",
    description: "Real-time analytics showing your learning journey with detailed insights.",
  },
  {
    icon: Shield,
    title: "Secure Authentication",
    description: "Enterprise-grade JWT security with role-based access control.",
  },
  {
    icon: Clock,
    title: "Resume Anywhere",
    description: "Pick up exactly where you left off across all your devices.",
  },
];

const stats = [
  { label: "Active Students", value: "12,000+", icon: Users },
  { label: "Video Lectures", value: "500+", icon: Video },
  { label: "Faculty Members", value: "85+", icon: GraduationCap },
  { label: "Completion Rate", value: "94%", icon: Award },
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Computer Science Student",
    content: "EduPortal transformed my learning experience. The progress tracking and bookmark features are game-changers for exam preparation.",
    avatar: "SC",
    color: "bg-blue-500",
  },
  {
    name: "Dr. Marcus Webb",
    role: "Faculty, Data Science",
    content: "As an educator, the analytics dashboard gives me invaluable insights into student engagement. I can tailor my lectures based on real data.",
    avatar: "MW",
    color: "bg-purple-500",
  },
  {
    name: "James Rodriguez",
    role: "Software Engineering Student",
    content: "The unit-wise organization and video quality are exceptional. I have completed 3 courses and the certificates helped me land my internship.",
    avatar: "JR",
    color: "bg-teal-500",
  },
];

const faqs = [
  {
    q: "How do I enroll in a course?",
    a: "Simply browse the course catalog, click on any course that interests you, and hit the Enroll button. You will get instant access to all lectures and materials.",
  },
  {
    q: "Can I download lectures for offline viewing?",
    a: "Yes! All video lectures and PDF notes can be downloaded for offline access. Your progress syncs when you are back online.",
  },
  {
    q: "How does the AI study assistant work?",
    a: "Our AI assistant analyzes your learning patterns and provides personalized study recommendations, answers questions, and helps clarify complex concepts.",
  },
  {
    q: "Is there a mobile app available?",
    a: "EduPortal is fully responsive and works seamlessly on mobile browsers. We are also working on native iOS and Android apps.",
  },
  {
    q: "How do faculty members upload content?",
    a: "Faculty can use the dedicated upload portal with drag-and-drop support, real-time progress tracking, and automated video processing.",
  },
];

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const Icon = feature.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative rounded-xl border border-[#1E293B] bg-[#0B1120] p-6 transition-all duration-300 hover:border-[#3B82F6] hover:shadow-lg hover:shadow-blue-500/10"
    >
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[#0A3AEC]/10 text-[#3B82F6] transition-colors group-hover:bg-[#0A3AEC]/20">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mb-2 text-lg font-semibold text-[#F8FAFC]">{feature.title}</h3>
      <p className="text-sm leading-relaxed text-[#94A3B8]">{feature.description}</p>
    </motion.div>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#050A14]">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-[#1E293B]/50 bg-[#050A14]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A3AEC]">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-[#F8FAFC]">EduPortal</span>
          </div>
          <div className="hidden items-center gap-8 md:flex">
            <button onClick={() => scrollTo("features")} className="text-sm text-[#94A3B8] transition-colors hover:text-[#F8FAFC]">Features</button>
            <button onClick={() => scrollTo("stats")} className="text-sm text-[#94A3B8] transition-colors hover:text-[#F8FAFC]">Statistics</button>
            <button onClick={() => scrollTo("testimonials")} className="text-sm text-[#94A3B8] transition-colors hover:text-[#F8FAFC]">Testimonials</button>
            <button onClick={() => scrollTo("faq")} className="text-sm text-[#94A3B8] transition-colors hover:text-[#F8FAFC]">FAQ</button>
            <button onClick={() => scrollTo("contact")} className="text-sm text-[#94A3B8] transition-colors hover:text-[#F8FAFC]">Contact</button>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              className="text-[#94A3B8] hover:text-[#F8FAFC]"
              onClick={() => navigate("/login")}
            >
              Login
            </Button>
            <Button
              className="bg-[#F59E0B] text-black hover:bg-[#D97706] font-medium"
              onClick={() => navigate("/login")}
            >
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative flex min-h-screen items-center justify-center overflow-hidden pt-16">
        <div className="absolute inset-0">
          <img
            src="/images/hero-bg.jpg"
            alt=""
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050A14]/60 via-[#050A14]/40 to-[#050A14]" />
        </div>
        <div className="absolute inset-0">
          <GridMetrics />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#1E293B] bg-[#0B1120]/80 px-4 py-2 backdrop-blur-sm">
              <Zap className="h-4 w-4 text-[#F59E0B]" />
              <span className="text-sm text-[#94A3B8]">Next-Gen Learning Management System</span>
            </div>
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-7xl">
              Manage, Stream,
              <br />
              <span className="bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent">
                and Learn.
              </span>
            </h1>
            <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-[#94A3B8]">
              The unified platform for modern education. Track attendance, access HD video lectures,
              and analyze student engagement — all in one powerful dashboard.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                className="animate-pulse-glow bg-[#0A3AEC] px-8 text-white hover:bg-[#1D4ED8]"
                onClick={() => navigate("/login")}
              >
                <Play className="mr-2 h-5 w-5" />
                Start Learning
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-[#1E293B] bg-[#0B1120]/50 text-[#F8FAFC] backdrop-blur-sm hover:bg-[#111D32] hover:text-white"
                onClick={() => scrollTo("features")}
              >
                Explore Features
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="mt-16"
          >
            <button onClick={() => scrollTo("features")} className="text-[#475569] transition-colors hover:text-[#94A3B8]">
              <ChevronDown className="h-8 w-8 animate-bounce" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <span className="mb-3 inline-block text-xs font-medium uppercase tracking-widest text-[#0A3AEC]">
              Features
            </span>
            <h2 className="mb-4 text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
              Everything You Need to Excel
            </h2>
            <p className="mx-auto max-w-2xl text-[#94A3B8]">
              A comprehensive suite of tools designed for both students and faculty to maximize learning outcomes.
            </p>
          </motion.div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <FeatureCard key={f.title} feature={f} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Dual Role Section */}
      <section className="relative border-y border-[#1E293B]/50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <span className="mb-3 inline-block text-xs font-medium uppercase tracking-widest text-[#8B5CF6]">
                For Students
              </span>
              <h2 className="mb-4 text-3xl font-bold text-[#F8FAFC]">
                Learn at Your Own Pace
              </h2>
              <p className="mb-6 text-[#94A3B8]">
                Access video lectures, track your progress with beautiful analytics, download study materials, and bookmark key moments for revision.
              </p>
              <ul className="space-y-3">
                {[
                  "Personalized learning dashboard",
                  "Video resume and bookmarking",
                  "Progress analytics and streaks",
                  "Offline notes access",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-[#94A3B8]">
                    <CheckCircle className="h-5 w-5 shrink-0 text-[#10B981]" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button
                className="mt-8 bg-[#8B5CF6] text-white hover:bg-[#7C3AED]"
                onClick={() => navigate("/login")}
              >
                Student Login
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="rounded-xl border border-[#1E293B] bg-[#0B1120] p-6"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-medium text-[#94A3B8]">My Progress</h3>
                <span className="rounded-full bg-[#10B981]/10 px-2 py-1 text-xs text-[#10B981]">On Track</span>
              </div>
              <div className="space-y-4">
                {[
                  { name: "Data Structures", progress: 78, color: "bg-blue-500" },
                  { name: "Web Development", progress: 45, color: "bg-purple-500" },
                  { name: "AI & ML", progress: 92, color: "bg-teal-500" },
                ].map((c) => (
                  <div key={c.name}>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="text-[#F8FAFC]">{c.name}</span>
                      <span className="text-[#94A3B8]">{c.progress}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[#111D32]">
                      <div
                        className={`h-full rounded-full ${c.color} transition-all duration-1000`}
                        style={{ width: `${c.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="mt-24 grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1 rounded-xl border border-[#1E293B] bg-[#0B1120] p-6"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-medium text-[#94A3B8]">Student Engagement</h3>
                <span className="rounded-full bg-[#10B981]/10 px-2 py-1 text-xs text-[#10B981]">Live</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Total Views", value: "2,847", change: "+12%" },
                  { label: "Avg. Completion", value: "68%", change: "+5%" },
                  { label: "Active Students", value: "156", change: "+23" },
                  { label: "Watch Time", value: "432h", change: "+18%" },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-lg bg-[#111D32] p-4">
                    <p className="text-xs text-[#94A3B8]">{stat.label}</p>
                    <div className="mt-1 flex items-end gap-2">
                      <span className="text-xl font-bold text-[#F8FAFC]">{stat.value}</span>
                      <span className="mb-0.5 text-xs text-[#10B981]">{stat.change}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <span className="mb-3 inline-block text-xs font-medium uppercase tracking-widest text-[#0A3AEC]">
                For Faculty
              </span>
              <h2 className="mb-4 text-3xl font-bold text-[#F8FAFC]">
                Teach with Data-Driven Insights
              </h2>
              <p className="mb-6 text-[#94A3B8]">
                Upload lectures, monitor student engagement, analyze completion rates, and broadcast announcements — all from a single powerful dashboard.
              </p>
              <ul className="space-y-3">
                {[
                  "Drag-and-drop video upload",
                  "Real-time engagement analytics",
                  "Student progress tracking",
                  "Automated announcement system",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-[#94A3B8]">
                    <CheckCircle className="h-5 w-5 shrink-0 text-[#10B981]" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button
                className="mt-8 bg-[#0A3AEC] text-white hover:bg-[#1D4ED8]"
                onClick={() => navigate("/login")}
              >
                Faculty Login
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
          >
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="group rounded-xl border border-[#1E293B] bg-[#0B1120] p-6 text-center transition-all duration-300 hover:border-[#3B82F6]"
                >
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#0A3AEC]/10 text-[#3B82F6] transition-colors group-hover:bg-[#0A3AEC]/20">
                    <Icon className="h-7 w-7" />
                  </div>
                  <div className="text-3xl font-bold text-[#F8FAFC]">{stat.value}</div>
                  <div className="mt-1 text-sm text-[#94A3B8]">{stat.label}</div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="border-y border-[#1E293B]/50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <span className="mb-3 inline-block text-xs font-medium uppercase tracking-widest text-[#10B981]">
              Testimonials
            </span>
            <h2 className="text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
              Trusted by Students and Faculty
            </h2>
          </motion.div>
          <div className="grid gap-6 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                viewport={{ once: true }}
                className="rounded-xl border border-[#1E293B] bg-[#0B1120] p-6"
              >
                <div className="mb-4 flex gap-1">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
                  ))}
                </div>
                <p className="mb-6 text-sm leading-relaxed text-[#94A3B8]">{t.content}</p>
                <div className="flex items-center gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-full ${t.color} text-sm font-bold text-white`}>
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#F8FAFC]">{t.name}</p>
                    <p className="text-xs text-[#475569]">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <span className="mb-3 inline-block text-xs font-medium uppercase tracking-widest text-[#F59E0B]">
              FAQ
            </span>
            <h2 className="text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </motion.div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="rounded-lg border border-[#1E293B] bg-[#0B1120] overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between px-6 py-4 text-left transition-colors hover:bg-[#111D32]"
                >
                  <span className="text-sm font-medium text-[#F8FAFC]">{faq.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 text-[#94A3B8] transition-transform ${openFaq === i ? "rotate-180" : ""}`}
                  />
                </button>
                {openFaq === i && (
                  <div className="border-t border-[#1E293B] px-6 py-4">
                    <p className="text-sm leading-relaxed text-[#94A3B8]">{faq.a}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A3AEC]/20 to-[#8B5CF6]/20" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Globe className="mx-auto mb-6 h-12 w-12 text-[#3B82F6]" />
            <h2 className="mb-4 text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
              Ready to Transform Your Learning?
            </h2>
            <p className="mb-8 text-[#94A3B8]">
              Join thousands of students and faculty already using EduPortal to achieve their educational goals.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                className="bg-[#F59E0B] px-8 text-black hover:bg-[#D97706] font-medium"
                onClick={() => navigate("/login")}
              >
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-[#1E293B] text-[#F8FAFC] hover:bg-[#111D32]"
                onClick={() => navigate("/contact")}
              >
                <Mail className="mr-2 h-5 w-5" />
                Contact Us
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="border-t border-[#1E293B] bg-[#0B1120] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A3AEC]">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <span className="text-lg font-bold text-[#F8FAFC]">EduPortal</span>
              </div>
              <p className="text-sm text-[#94A3B8]">
                The unified platform for modern education. Learn anytime, anywhere.
              </p>
            </div>
            <div>
              <h4 className="mb-4 text-sm font-semibold text-[#F8FAFC]">Platform</h4>
              <ul className="space-y-2">
                {["Features", "Courses", "Analytics", "AI Assistant"].map((item) => (
                  <li key={item}>
                    <button onClick={() => scrollTo("features")} className="text-sm text-[#94A3B8] transition-colors hover:text-[#F8FAFC]">
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-4 text-sm font-semibold text-[#F8FAFC]">Resources</h4>
              <ul className="space-y-2">
                {[
                  { label: "Documentation", action: () => scrollTo("faq") },
                  { label: "Contact Us", action: () => navigate("/contact") },
                  { label: "Guestbook", action: () => navigate("/guestbook") },
                  { label: "AI Chat", action: () => navigate("/ai-chat") },
                ].map((item) => (
                  <li key={item.label}>
                    <button onClick={item.action} className="text-sm text-[#94A3B8] transition-colors hover:text-[#F8FAFC]">
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-4 text-sm font-semibold text-[#F8FAFC]">Connect</h4>
              <div className="flex gap-3">
                {[
                  { icon: MessageSquare, label: "Chat" },
                  { icon: Mail, label: "Email" },
                  { icon: Globe, label: "Web" },
                ].map((social) => (
                  <button
                    key={social.label}
                    onClick={() => navigate("/contact")}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E293B] text-[#94A3B8] transition-colors hover:border-[#3B82F6] hover:text-[#3B82F6]"
                  >
                    <social.icon className="h-4 w-4" />
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-12 border-t border-[#1E293B] pt-8 text-center">
            <p className="text-sm text-[#475569]">
              © 2025 EduPortal. All rights reserved. Built for the future of education.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
