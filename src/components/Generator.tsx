import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Loader2, Download, Printer } from "lucide-react";
import { generateColoringPage } from "../lib/gemini";
import jsPDF from "jspdf";

export default function Generator() {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setImageUrl(null);
    
    const url = await generateColoringPage(prompt);
    setImageUrl(url);
    setIsGenerating(false);
  };

  const downloadPDF = () => {
    if (!imageUrl) return;
    const pdf = new jsPDF("p", "mm", "a4");
    const width = pdf.internal.pageSize.getWidth();
    const height = pdf.internal.pageSize.getHeight();
    
    pdf.addImage(imageUrl, "PNG", 10, 10, width - 20, height - 20);
    pdf.save(`coloring-page-${prompt.slice(0, 10)}.pdf`);
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row overflow-hidden min-h-[calc(100vh-64px)]">
      {/* Sidebar Controls */}
      <aside className="w-full md:w-[400px] border-r-2 border-ink p-8 flex flex-col justify-between bg-zinc-50 overflow-y-auto">
        <div className="space-y-12">
          {/* Header & Logo (for mobile) */}
          <div className="md:hidden mb-8">
             <h1 className="text-4xl font-black uppercase mb-2">AI Drawing Book</h1>
             <p className="text-xs italic text-zinc-600">1 क्लिक में प्रिंट करने लायक ड्रॉइंग बुक बनाओ</p>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Prompt Input</label>
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
                placeholder="यहाँ लिखो जैसे 'Cute Dinosaur'"
                className="w-full p-4 border-2 border-ink focus:bg-ink focus:text-paper transition-colors outline-none font-bold placeholder:text-zinc-300"
              />
            </div>
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full bg-ink text-paper py-4 font-bold uppercase tracking-widest hover:bg-zinc-800 transition-colors border-2 border-ink disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : "Generate Magic"}
            </button>
          </div>

          <div>
             <h3 className="text-xs font-bold uppercase mb-4 text-zinc-400">How it works</h3>
             <div className="space-y-3">
                {[
                  { step: "01", text: "Type your imagination" },
                  { step: "02", text: "Generate AI sketch" },
                  { step: "03", text: "Download & Print" }
                ].map((s) => (
                  <div key={s.step} className="flex items-center gap-3 text-sm font-medium">
                    <span className="w-6 h-6 border border-ink rounded-full flex items-center justify-center text-[10px] font-bold shrink-0">{s.step}</span>
                    <span>{s.text}</span>
                  </div>
                ))}
             </div>
          </div>
        </div>

        <div className="mt-12 bg-white border-2 border-ink p-4 flex flex-col items-center justify-center text-center">
          <span className="font-black text-xs uppercase mb-1">Free Forever</span>
          <p className="text-[10px] text-zinc-500 font-medium uppercase tracking-tighter">No credits, no payments, just art.</p>
        </div>
      </aside>

      {/* Main Preview Area */}
      <main id="generator" className="flex-1 bg-white p-6 md:p-12 flex flex-col items-center justify-center relative bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px]">
        <AnimatePresence mode="wait">
          {isGenerating ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center"
            >
              <div className="w-16 h-16 border-2 border-ink border-t-transparent rounded-full animate-spin mb-4" />
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Sketching your prompt...</p>
            </motion.div>
          ) : imageUrl ? (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center w-full"
            >
              <div className="w-full max-w-[500px] aspect-[1/1.4] bg-white border-2 border-ink shadow-[20px_20px_0px_0px_rgba(0,0,0,0.05)] relative overflow-hidden flex flex-col">
                <div className="flex-1 p-8 flex items-center justify-center overflow-hidden">
                  <img
                    src={imageUrl}
                    alt={prompt}
                    className="max-w-full max-h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="h-12 border-t-2 border-ink flex items-center px-4 justify-between bg-zinc-50">
                    <span className="text-[10px] font-bold uppercase overflow-hidden text-ellipsis whitespace-nowrap max-w-[150px]">{prompt}</span>
                    <span className="text-[10px] font-bold uppercase shrink-0">PAGE 01</span>
                </div>
              </div>

              <div className="mt-12 flex flex-wrap justify-center gap-4">
                <button
                  onClick={downloadPDF}
                  className="flex items-center gap-2 bg-white border-2 border-ink px-8 py-3 font-bold uppercase text-sm hover:bg-zinc-50 transition-all active:translate-y-1 active:shadow-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </button>
                <button
                  onClick={() => window.print()}
                  className="flex items-center gap-2 bg-ink text-paper px-8 py-3 font-bold uppercase text-sm hover:bg-zinc-800 transition-all active:translate-y-1 active:shadow-none shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]"
                >
                  <Printer className="w-4 h-4" />
                  Print Now
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center opacity-20 filter grayscale"
            >
               <svg width="200" height="200" viewBox="0 0 200 200" fill="none" className="mb-8">
                <rect x="20" y="20" width="160" height="160" stroke="black" strokeWidth="2" strokeDasharray="8 8" />
                <path d="M60 70 L140 130 M60 130 L140 70" stroke="black" strokeWidth="1" />
              </svg>
              <p className="text-xs font-black uppercase tracking-widest">Awaiting prompt</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Thumbnail Overlay */}
        <div className="hidden lg:flex absolute bottom-8 right-8 gap-2">
          {[1, 2, 3].map(i => (
            <div key={i} className="w-12 h-12 border border-ink bg-white/50 backdrop-blur-sm" />
          ))}
          <div className="w-12 h-12 border border-ink bg-white flex items-center justify-center font-bold text-xs uppercase">+4</div>
        </div>
      </main>
    </div>
  );
}
