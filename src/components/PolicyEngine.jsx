import { GitBranch, Check } from "lucide-react";
import { motion } from "framer-motion";
import { policy } from "../data";

export default function PolicyEngine() {
  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <div className="card-label">
        <GitBranch size={13} /> Deterministic policy engine
      </div>

      <div className="rule-box">
        <div className="rule-id">{policy.ruleId}</div>
        <div className="rule-owner">{policy.owner}</div>
        <div className="rule-desc">{policy.description}</div>
      </div>

      {policy.conditions.map((c, i) => (
        <motion.div
          key={c.label}
          className="cond-row"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 + i * 0.15, duration: 0.3 }}
        >
          <div className="cond-check">
            <Check size={11} />
          </div>
          <div>
            {c.label}
            <span className="cond-detail">— {c.detail}</span>
          </div>
        </motion.div>
      ))}

      <motion.div
        className="result-badge"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.7, duration: 0.3 }}
      >
        Result: {policy.result} — {policy.conditions.length}/
        {policy.conditions.length} conditions met
      </motion.div>
    </motion.div>
  );
}
