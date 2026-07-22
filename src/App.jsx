import { useState } from "react";
import Topbar from "./components/Topbar";
import UploadMode from "./components/UploadMode";
import LiveMode from "./components/LiveMode";
import FabricDetails from "./components/FabricDetails";

export default function App() {
  const [mode, setMode] = useState("upload");
  const [view, setView] = useState("dashboard"); // "dashboard" | "report"
  const [activeRecord, setActiveRecord] = useState(null);

  function openReport(record) {
    setActiveRecord(record);
    setView("report");
  }

  return (
    <div className="min-h-screen bg-canvas flex flex-col">
      <Topbar mode={mode} setMode={setMode} view={view} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-8">
        {view === "dashboard" ? (
          mode === "upload" ? (
            <UploadMode onViewReport={openReport} />
          ) : (
            <LiveMode />
          )
        ) : (
          <FabricDetails record={activeRecord} onBack={() => setView("dashboard")} />
        )}
      </main>

      <footer className="px-6 py-3 text-center font-mono text-[11px] text-ink-500/70">
        FabricIQ · Inspection Officer Console · detection engine: OpenCV contour + histogram analysis (mock mode)
      </footer>
    </div>
  );
}
