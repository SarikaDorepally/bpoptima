import { ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <motion.div
      className="hero"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div>
        <div className="hero-brand">
          <ShieldCheck size={16} color="var(--blue)" />
          GroundSet
        </div>
        <div className="hero-title">The decision journey</div>
        <div className="hero-sub">
          Don't read about how GroundSet works. Watch it turn one document into
          a routed decision with a sealed audit trail — the same five steps
          run on every claim, credit request, or invoice it processes.
        </div>
      </div>
    </motion.div>
  );
}
