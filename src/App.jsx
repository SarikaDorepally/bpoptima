import { useState } from "react";
import "./App.css";
import Hero from "./components/Hero";
import Stepper from "./components/Stepper";
import UploadCard from "./components/UploadCard";
import Extraction from "./components/Extraction";
import PolicyEngine from "./components/PolicyEngine";
import Decision from "./components/Decision";
import AuditTrail from "./components/AuditTrail";

// stage: 0 upload, 1 extraction, 2 policy, 3 decision, 4 audit
export default function App() {
  const [uploaded, setUploaded] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [stage, setStage] = useState(0);

  function handleUpload() {
    setUploaded(true);
  }

  function handleProcess() {
    setProcessing(true);
    // Mocked pipeline — timed reveal of each stage, nothing live-called.
    setTimeout(() => setStage(1), 500);
    setTimeout(() => setStage(2), 1900);
    setTimeout(() => setStage(3), 3400);
    setTimeout(() => setStage(4), 4700);
    setTimeout(() => setProcessing(false), 4700);
  }

  function handleReset() {
    setUploaded(false);
    setProcessing(false);
    setStage(0);
  }

  return (
    <div className="app">
      <Hero />
      <Stepper current={stage} />

      <UploadCard
        uploaded={uploaded}
        onUpload={handleUpload}
        onProcess={handleProcess}
        processing={processing}
      />

      {stage >= 1 && <Extraction />}
      {stage >= 2 && <PolicyEngine />}
      {stage >= 3 && <Decision />}
      {stage >= 4 && <AuditTrail onReset={handleReset} />}

      <div className="footer-note">
        GroundSet extracts evidence and routes it. It never decides —
        the client's own rule does, every time, the same way.
      </div>
    </div>
  );
}
