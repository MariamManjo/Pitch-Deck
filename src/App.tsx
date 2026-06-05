import React, { useState } from "react";
import { 
  Sparkles, 
  Lightbulb, 
  Trash2, 
  Copy, 
  ArrowLeft, 
  ArrowRight, 
  RefreshCw, 
  CheckCircle, 
  Cpu, 
  BookOpen, 
  Target,
  FolderDot,
  Mail,
  Phone
} from "lucide-react";
import { translations, moitaneDeck, slideTeachingCatalog } from "./data";
import { SlidePreviews } from "./components/SlidePreviews";
import { SlideBlueprint } from "./components/SlideBlueprint";
import { PitchDeckData, AppLanguage } from "./types";

export default function App() {
  const [lang, setLang] = useState<AppLanguage>("ka");
  const [activeSlide, setActiveSlide] = useState<number>(1);
  const [slideViewType, setSlideViewType] = useState<"blueprint" | "example">("blueprint");

  const t = translations[lang];
  const activeDeck = moitaneDeck;

  // Render current teaching data based on currently selected slide ID
  const activeTeachingGuide = slideTeachingCatalog.find(s => s.id === activeSlide) || slideTeachingCatalog[0];

  return (
    <div className="min-h-screen bg-[#070707] text-slate-100 font-sans antialiased text-sm pb-16 selection:bg-indigo-500 selection:text-white">
      
      {/* Upper Accent Bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-indigo-600 via-indigo-500 to-[#0A0A0A]" />

      {/* Navbar with brand identity and controls */}
      <header className="border-b border-white/10 bg-[#0A0A0A]/90 backdrop-blur-md sticky top-0 z-50 px-4 py-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 bg-indigo-600 flex items-center justify-center transform rotate-3 hover:rotate-0 transition-transform duration-300">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <span className="text-2xl font-black tracking-tight text-white uppercase font-sans">
                  PitchCraft
                </span>
                <span className="py-0.5 px-2.5 bg-indigo-500/10 text-indigo-400 rounded-sm text-[9px] font-mono font-black uppercase border border-indigo-500/30 tracking-widest animate-pulse">
                  PRO GUIDE
                </span>
              </div>
              <p className="text-[10.5px] text-white/40 uppercase tracking-widest font-mono">BILDING SUCCESSFUL STARTUPS STEP-BY-STEP</p>
            </div>
          </div>

          <div className="flex bg-black p-1 border border-white/10 rounded-sm text-xs font-mono">
            <button
              onClick={() => setLang("ka")}
              className={`py-1 px-3 uppercase tracking-wider font-extrabold transition-all duration-300 ${
                lang === "ka"
                  ? "bg-indigo-600 text-white"
                  : "text-white/40 hover:text-white"
              }`}
            >
              ქართული
            </button>
            <button
              onClick={() => setLang("en")}
              className={`py-1 px-3 uppercase tracking-wider font-extrabold transition-all duration-300 ${
                lang === "en"
                  ? "bg-indigo-600 text-white"
                  : "text-white/40 hover:text-white"
              }`}
            >
              English
            </button>
          </div>

        </div>
      </header>

      {/* Hero Header Intro with Space Grotesk Big Typography aesthetics */}
      <section className="bg-gradient-to-b from-[#0A0A0A] to-[#070707] py-12 border-b border-white/10 text-center px-4">
        <div className="max-w-4xl mx-auto space-y-3">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tighter uppercase font-sans">
            CREATE WINNING PRESENTATIONS
          </h1>
          <p className="text-sm text-transparent text-stroke-white tracking-widest font-mono uppercase">
            {t.subtitle}
          </p>
          <p className="text-xs text-white/50 max-w-2xl mx-auto leading-relaxed">
            {lang === "ka" 
              ? "ისწავლე სტარტაპის შეჯიბრებებში გამარჯვება Moitane-ს რეალურ სტრუქტურაზე დაყრდნობით. გაეცანი სლაიდების სტრუქტურულ მონახაზს და შესაბამის მაგალითებს."
              : "Learn from top GITA/Accelerator models using the real-world Moitane case study. Browse structural blueprinted lessons paired with real-world slide examples."}
          </p>
        </div>
      </section>

      {/* Main Grid Workspace */}
      <main className="max-w-7xl mx-auto px-4 py-10 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT PANEL: 14 Slides Navigation Sidebar */}
          <section className="lg:col-span-3 bg-[#0A0A0A] p-6 rounded-none border border-white/10 space-y-4">
            <h3 className="text-xs font-black text-white uppercase tracking-[0.25em] pb-3 border-b border-white/10 flex items-center gap-2">
              <FolderDot className="w-4 h-4 text-indigo-500" /> {t.sidebarTitle}
            </h3>
            
            <div className="space-y-1 max-h-[520px] overflow-y-auto pr-1">
              {slideTeachingCatalog.map((slide) => {
                const isActive = activeSlide === slide.id;
                return (
                  <button
                    key={slide.id}
                    id={`nav-slide-${slide.id}`}
                    onClick={() => setActiveSlide(slide.id)}
                    className={`w-full text-left py-2.5 px-3 rounded-none text-xs transition-all duration-300 group flex items-center justify-between border ${
                      isActive
                        ? "bg-indigo-600 border-indigo-500 text-white font-black uppercase tracking-wider"
                        : "border-transparent text-slate-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <span className="truncate pr-1">
                      {lang === "ka" ? slide.titleKa : slide.titleEn}
                    </span>
                    <span className={`text-[10px] font-mono font-bold shrink-0 uppercase ${isActive ? "text-white" : "text-slate-500 group-hover:text-slate-300"}`}>
                      S{String(slide.id).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="pt-2">
              <div className="bg-black/40 p-3 rounded-none border border-white/10 text-[11px] text-white/50 leading-relaxed font-mono uppercase">
                {lang === "ka" ? (
                  <p>✓ <strong>სტრუქტურის რჩევა:</strong> 14 სლაიდი ითვლება ოპტიმალურ სტანდარტად GITA-ს 150კ და ანგელოზთა შეხვედრებისთვის.</p>
                ) : (
                  <p>✓ <strong>Structure Guidance:</strong> This 14-slide methodology matches elite benchmarks used by GITA, 500 Global, and YC.</p>
                )}
              </div>
            </div>
          </section>

          {/* MAIN CENTER WORKSPACE: Interactive Simulator & Guide (Expanded to lg:col-span-9 for wide readability) */}
          <section className="lg:col-span-9 space-y-8">
            
            {/* Slide Viewer Header with high-contrast tab toggle */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-[#0A0A0A] p-4 border-t border-x border-white/10 gap-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-indigo-500 rounded-full animate-ping shrink-0" />
                <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                  {lang === "ka" ? "სლაიდი" : "Slide"} {activeSlide} / 14
                </span>
              </div>

              {/* View switcher: Blueprint vs Example */}
              <div className="flex bg-black p-1 border border-white/10 rounded-sm text-xs font-mono w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setSlideViewType("blueprint")}
                  className={`flex-1 sm:flex-none py-1.5 px-5 uppercase tracking-wider font-extrabold transition-all duration-300 rounded-sm ${
                    slideViewType === "blueprint"
                      ? "bg-cyan-600 text-white"
                      : "text-white/40 hover:text-white"
                  }`}
                >
                  📐 {lang === "ka" ? "სტრუქტურა" : "Structure"}
                </button>
                <button
                  type="button"
                  onClick={() => setSlideViewType("example")}
                  className={`flex-1 sm:flex-none py-1.5 px-5 uppercase tracking-wider font-extrabold transition-all duration-300 rounded-sm ${
                    slideViewType === "example"
                      ? "bg-indigo-600 text-white"
                      : "text-white/40 hover:text-white"
                  }`}
                >
                  ✨ {lang === "ka" ? "მაგალითი" : "Example"}
                </button>
              </div>
            </div>

            {/* Simulated Live Pitch Deck Canvas */}
            <div className="bg-black p-1 border border-white/10 shadow-2xl relative">
              
              {slideViewType === "blueprint" ? (
                <div className="p-2 bg-[#0A0A0A] transition-all duration-300">
                  <SlideBlueprint slideId={activeSlide} lang={lang} />
                </div>
              ) : (
                <div className="transition-all duration-300 transform opacity-100 p-2 bg-[#0A0A0A]">
                  <SlidePreviews slideId={activeSlide} deck={activeDeck} />
                </div>
              )}

              {/* Navigation Arrows overlay at bottom of canvas */}
              <div className="flex justify-between items-center bg-[#0A0A0A] p-4 border-t border-white/10">
                <button
                  onClick={() => setActiveSlide(prev => Math.max(1, prev - 1))}
                  disabled={activeSlide === 1}
                  className="py-1.5 px-4 bg-black hover:bg-indigo-600 hover:text-white text-slate-300 border border-white/10 text-xs font-extrabold uppercase tracking-widest flex items-center gap-1.5 transition duration-300 disabled:opacity-20 disabled:pointer-events-none"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  {lang === "ka" ? "უკან" : "Back"}
                </button>

                <div className="flex gap-1.5 overflow-x-auto max-w-[120px] sm:max-w-none py-1 scrollbar-none">
                  {Array.from({ length: 14 }).map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveSlide(idx + 1)}
                      className={`h-2 transition-all shrink-0 rounded-none ${
                        activeSlide === idx + 1
                          ? "bg-indigo-500 w-5"
                          : "bg-white/10 hover:bg-white/30 w-2"
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={() => setActiveSlide(prev => Math.min(14, prev + 1))}
                  disabled={activeSlide === 14}
                  className="py-1.5 px-4 bg-black hover:bg-indigo-600 hover:text-white text-slate-300 border border-white/10 text-xs font-extrabold uppercase tracking-widest flex items-center gap-1.5 transition duration-300 disabled:opacity-20 disabled:pointer-events-none"
                >
                  {lang === "ka" ? "წინ" : "Next"}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* TEACHING OUTLINE MANUALS & PRO-TIPS: Content tabs below slide */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-2">
              
              {slideViewType === "blueprint" ? (
                <>
                  {/* Slide objective box in Bold Typography styling */}
                  <div className="bg-[#0A0A0A] p-5 rounded-none border border-white/10 relative overflow-hidden flex flex-col justify-between">
                    <div className="absolute right-0 bottom-0 w-20 h-20 bg-cyan-600/5 rounded-full blur-2xl font-mono pointer-events-none" />
                    <div>
                      <h4 className="text-[11px] font-black text-cyan-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                        <Target className="w-4 h-4 text-cyan-400" />
                        {t.objectiveHeader}
                      </h4>
                      <p className="text-slate-200 text-xs leading-relaxed font-medium">
                        {lang === "ka" ? activeTeachingGuide.objectiveKa : activeTeachingGuide.objectiveEn}
                      </p>
                    </div>
                  </div>

                  {/* Visual recommendations checklist with monospace styling */}
                  <div className="bg-[#0A0A0A] p-5 rounded-none border border-white/10">
                    <h4 className="text-[11px] font-black text-white/50 uppercase tracking-wider mb-2">
                      {t.visualsHeader}
                    </h4>
                    <p className="text-cyan-400 text-xs font-mono uppercase leading-normal">
                      {lang === "ka" ? activeTeachingGuide.visualGuidelinesKa : activeTeachingGuide.visualGuidelinesEn}
                    </p>
                  </div>
                </>
              ) : (
                <>
                  {/* Startup pro pitching tips list in beautiful minimal containers */}
                  <div className="bg-[#0A0A0A] border-l-4 border-l-indigo-600 border border-white/10 p-5 rounded-none text-slate-200 md:col-span-2">
                    <h4 className="text-[11px] font-black text-indigo-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                      <Lightbulb className="w-4 h-4 text-indigo-400 animate-pulse" />
                      {t.proTipsHeader}
                    </h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 text-xs leading-relaxed">
                      {(lang === "ka" ? activeTeachingGuide.proTipsKa : activeTeachingGuide.proTipsEn).map((tip, index) => (
                        <li key={index} className="flex gap-2.5 text-slate-300 items-start">
                          <span className="text-indigo-400 font-extrabold font-mono shrink-0">[0{index + 1}]</span>
                          <span className="font-light">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}

            </div>

          </section>

        </div>
      </main>

      {/* Footer copyright */}
      <footer className="border-t border-white/10 bg-[#0A0A0A] py-10 mt-16 text-center text-xs text-slate-500 font-mono">
        <div className="max-w-7xl mx-auto px-4 space-y-3 uppercase tracking-wider">
          <p>© 2026 PitchCraft Studio. Built for educational startup hackathons and accelerators across Georgia.</p>
          <div className="flex flex-wrap justify-center gap-4 text-white/20 max-w-lg mx-auto text-[10px]">
            <span>500 Georgia Standard</span><span>•</span><span>GITA Framework</span><span>•</span><span>AXIN Angels Validated</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
