import { useState } from "react";
import { Gavel, ChevronDown, ChevronUp, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { decision, explanation } from "../data";

export default function Decision() {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <div className="card-label">
        <Gavel size={13} /> Decision
      </div>

      <div className="decision-wrap">
        <motion.div
          className="decision-badge"
          initial={{ scale: 0.85, opacity: 0, rotate: -2 }}
          animate={{ scale: 1, opacity: 1, rotate: -2 }}
          transition={{ delay: 0.15, duration: 0.4, ease: "backOut" }}
        >
          {decision.status}
        </motion.div>
        <div className="decision-routed">{decision.routedTo}</div>
        <div className="decision-note">{decision.note}</div>
      </div>

      <div style={{ marginTop: 20 }}>
        <button className="explain-trigger" onClick={() => setOpen(!open)}>
          {explanation.question}
          {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              className="explain-panel"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              style={{ overflow: "hidden" }}
            >
              {explanation.reasons.map((r) => (
                <div className="explain-reason" key={r}>
                  <div className="cond-check">
                    <Check size={11} />
                  </div>
                  {r}
                </div>
              ))}
              <div className="explain-footer">
                <b>{explanation.footer}</b>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
