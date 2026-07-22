import { useEffect, useRef, useState } from "react";
import Webcam from "react-webcam";
import BoundingBoxOverlay from "./BoundingBoxOverlay";
import ResultsPanel from "./ResultsPanel";
import { USE_MOCK, mockLiveFrame } from "../mockData";

const WS_URL = "ws://localhost:8000/ws/analyze";
const CAPTURE_INTERVAL_MS = 1000;

export default function LiveMode() {
  const webcamRef = useRef(null);
  const wsRef = useRef(null);
  const intervalRef = useRef(null);

  const [streaming, setStreaming] = useState(false);
  const [result, setResult] = useState({ defects: [], clean: true });
  const [error, setError] = useState(null);

  useEffect(() => {
    return () => stopStreaming();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function startStreaming() {
    setError(null);
    setStreaming(true);

    if (!USE_MOCK) {
      const ws = new WebSocket(WS_URL);
      ws.onmessage = (event) => {
        try {
          setResult(JSON.parse(event.data));
        } catch {
          /* ignore malformed frame */
        }
      };
      ws.onerror = () => setError("Live connection failed. Check the backend.");
      wsRef.current = ws;
    }

    intervalRef.current = setInterval(() => {
      const frame = webcamRef.current?.getScreenshot();
      if (!frame) return;

      if (USE_MOCK) {
        setResult(mockLiveFrame());
      } else if (wsRef.current?.readyState === WebSocket.OPEN) {
        wsRef.current.send(JSON.stringify({ image: frame }));
      }
    }, CAPTURE_INTERVAL_MS);
  }

  function stopStreaming() {
    setStreaming(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (wsRef.current) wsRef.current.close();
    intervalRef.current = null;
    wsRef.current = null;
    setResult({ defects: [], clean: true });
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
      <div className="space-y-4">
        <div className="relative aspect-video bg-ink-950 rounded-xl2 overflow-hidden shadow-card">
          {streaming ? (
            <>
              <Webcam
                ref={webcamRef}
                audio={false}
                screenshotFormat="image/jpeg"
                className="w-full h-full object-cover"
              />
              <BoundingBoxOverlay defects={result.defects} />
              <div className="absolute top-3 right-3 z-20 font-mono text-xs glass text-ink-900 px-3 py-1.5 rounded-full shadow-card">
                {result.defects.length} defect{result.defects.length === 1 ? "" : "s"} detected
              </div>
              <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5 font-mono text-xs bg-reject text-white px-3 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                LIVE
              </div>
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <p className="font-display text-lg font-semibold text-white/50">Camera feed idle</p>
            </div>
          )}
        </div>

        <button
          onClick={streaming ? stopStreaming : startStreaming}
          className={`font-display font-semibold px-6 py-2.5 rounded-xl2 shadow-pop transition-colors text-white ${
            streaming ? "bg-reject hover:bg-reject/90" : "bg-brand-600 hover:bg-brand-700"
          }`}
        >
          {streaming ? "Stop Feed" : "Start Feed"}
        </button>
      </div>

      <ResultsPanel defects={result.defects} clean={result.clean} loading={false} error={error} />
    </div>
  );
}
