import { Lock } from "lucide-react";
import { motion } from "framer-motion";
import { auditTrail } from "../data";

export default function AuditTrail({ onReset }) {
  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <div className="card-label">
        <Lock size={13} /> Audit trail — immutable, append-only
      </div>

      {auditTrail.map((row, i) => (
        <motion.div
          key={row.event}
          className="audit-row"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 + i * 0.12, duration: 0.3 }}
        >
          <div className="audit-time">{row.time}</div>
          <div>
            <div className="audit-event">{row.event}</div>
            <div className="audit-detail">{row.detail}</div>
          </div>
        </motion.div>
      ))}

      <div className="btn-row">
        <button className="btn" onClick={onReset}>
          Run again
        </button>
      </div>
    </motion.div>
  );
}
