import { useRef, useState } from "react";
import axios from "axios";
import BoundingBoxOverlay from "./BoundingBoxOverlay";
import ResultsPanel from "./ResultsPanel";
import { USE_MOCK, MOCK_ANALYZE_RESPONSE, MOCK_CLEAN_RESPONSE, buildMockFabricRecord } from "../mockData";

const API_URL = "http://localhost:8000/analyze";

export default function UploadMode({ onViewReport }) {
  const [imageSrc, setImageSrc] = useState(null);
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef(null);

  function handleFile(f) {
    if (!f || !f.type.match(/image\/(jpeg|png)/)) {
      setError("Please upload a .jpg or .png image.");
      return;
    }
    setError(null);
    setResult(null);
    setFile(f);
    setImageSrc(URL.createObjectURL(f));
  }

  function onDrop(e) {
    e.preventDefault();
    setDragActive(false);
    handleFile(e.dataTransfer.files?.[0]);
  }

  async function analyze() {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      if (USE_MOCK) {
        await new Promise((r) => setTimeout(r, 1200));
        const mock = Math.random() < 0.25 ? MOCK_CLEAN_RESPONSE : MOCK_ANALYZE_RESPONSE;
        setResult(mock);
      } else {
        const formData = new FormData();
        formData.append("image", file);
        const { data } = await axios.post(API_URL, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setResult(data);
      }
    } catch (err) {
      setError("Analysis failed. Check the backend connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
      <div className="space-y-4">
        {!imageSrc ? (
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={onDrop}
            onClick={() => inputRef.current?.click()}
            className={`aspect-video border-2 border-dashed rounded-xl2 flex flex-col items-center justify-center cursor-pointer transition-colors bg-white shadow-card ${
              dragActive ? "border-brand-600 bg-brand-50" : "border-ink-300 hover:border-brand-500"
            }`}
          >
            <div className="w-12 h-12 rounded-full bg-brand-50 flex items-center justify-center mb-3">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2">
                <path d="M12 16V4M12 4l-4 4M12 4l4 4" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="font-display text-lg font-bold text-ink-900">Drop fabric image</p>
            <p className="font-body text-sm text-ink-500 mt-1">or click to browse — .jpg / .png</p>
            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
          </div>
        ) : (
          <div className="relative aspect-video bg-ink-950 rounded-xl2 overflow-hidden shadow-card">
            <img src={imageSrc} alt="Uploaded fabric" className="w-full h-full object-contain" />
            {result && !result.clean && <BoundingBoxOverlay defects={result.defects} />}
            {loading && (
              <div className="absolute inset-0 bg-ink-950/50 flex items-center justify-center backdrop-blur-[1px]">
                <div className="absolute left-0 right-0 h-0.5 bg-brand-500 shadow-pop animate-scan" />
                <span className="font-mono text-sm text-white bg-ink-950/80 px-3 py-1.5 rounded-full">
                  Analyzing…
                </span>
              </div>
            )}
          </div>
        )}

        <div className="flex gap-3">
          <button
            onClick={analyze}
            disabled={!file || loading}
            className="font-display font-semibold bg-brand-600 hover:bg-brand-700 disabled:bg-ink-300 text-white px-6 py-2.5 rounded-xl2 shadow-pop transition-colors"
          >
            {loading ? "Analyzing…" : "Start Inspection"}
          </button>
          {imageSrc && (
            <button
              onClick={() => {
                setImageSrc(null);
                setFile(null);
                setResult(null);
                setError(null);
              }}
              className="font-body text-sm text-ink-500 hover:text-ink-900 px-4 py-2.5"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      <ResultsPanel
        defects={result?.defects || []}
        clean={result?.clean}
        loading={loading}
        error={error}
        onViewReport={
          result ? () => onViewReport(buildMockFabricRecord(result, imageSrc)) : undefined
        }
      />
    </div>
  );
}
