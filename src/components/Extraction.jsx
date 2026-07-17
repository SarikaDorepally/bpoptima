import { ScanLine } from "lucide-react";
import { motion } from "framer-motion";
import { extractedFields } from "../data";

export default function Extraction() {
  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <div className="card-label">
        <ScanLine size={13} /> Evidence extraction
      </div>
      {extractedFields.map((f, i) => (
        <motion.div
          key={f.label}
          className="field-row"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 + i * 0.12, duration: 0.35 }}
        >
          <div className="field-label">{f.label}</div>
          <div className="field-value">
            {f.value}
            <span className="field-source">{f.source}</span>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
