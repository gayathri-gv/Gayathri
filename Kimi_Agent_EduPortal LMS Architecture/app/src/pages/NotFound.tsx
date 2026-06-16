import { useNavigate } from "react-router";
import { motion } from "framer-motion";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#050A14]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="mb-6 text-9xl font-bold text-[#1E293B]">404</div>
        <h1 className="mb-2 text-2xl font-bold text-[#F8FAFC]">Page Not Found</h1>
        <p className="mb-8 text-sm text-[#94A3B8]">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="flex justify-center gap-3">
          <Button
            variant="outline"
            className="border-[#1E293B] text-[#F8FAFC] hover:bg-[#111D32]"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Go Back
          </Button>
          <Button
            className="bg-[#0A3AEC] text-white hover:bg-[#1D4ED8]"
            onClick={() => navigate("/")}
          >
            <Home className="mr-2 h-4 w-4" />
            Home
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
