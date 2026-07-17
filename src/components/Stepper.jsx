const STEPS = [
  "Upload",
  "Extraction",
  "Policy Engine",
  "Decision",
  "Audit Trail",
];

export default function Stepper({ current }) {
  return (
    <div className="stepper">
      {STEPS.map((label, i) => (
        <div key={label} style={{ display: "flex", alignItems: "center" }}>
          <div
            className={
              "stepper-item " +
              (i === current ? "active" : i < current ? "done" : "")
            }
          >
            {String(i + 1).padStart(2, "0")} · {label}
          </div>
          {i < STEPS.length - 1 && <div className="stepper-line" />}
        </div>
      ))}
    </div>
  );
}
