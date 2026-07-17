import { FileText, UploadCloud } from "lucide-react";
import { motion } from "framer-motion";
import { invoice } from "../data";

export default function UploadCard({ uploaded, onUpload, onProcess, processing }) {
  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="card-label">
        <UploadCloud size={13} /> Sample document
      </div>

      {!uploaded ? (
        <div className="upload-zone">
          Drop an invoice here, or use the sample below — this demo plays back
          a real GroundSet run rather than parsing arbitrary files live,
          so the story stays consistent every time.
          <div className="btn-row" style={{ justifyContent: "center" }}>
            <button className="btn btn-primary" onClick={onUpload}>
              Use sample invoice.pdf
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="upload-zone filled">
            <div className="file-icon">
              <FileText size={18} />
            </div>
            <div>
              <div className="file-name">{invoice.fileName}</div>
              <div className="file-meta">{invoice.fileMeta}</div>
            </div>
          </div>
          <div className="btn-row">
            <button
              className="btn btn-primary"
              onClick={onProcess}
              disabled={processing}
            >
              {processing ? "Processing…" : "Process document"}
            </button>
          </div>
        </>
      )}
    </motion.div>
  );
}
