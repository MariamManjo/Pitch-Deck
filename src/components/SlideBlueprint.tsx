import React from "react";
import { 
  Maximize, 
  Layers, 
  AlertOctagon, 
  HelpCircle, 
  Smartphone, 
  DollarSign, 
  GitCommit, 
  HelpCircle as QuestionIcon, 
  Users2, 
  Grid3X3, 
  TrendingUp, 
  ShieldCheck, 
  Sparkles,
  QrCode
} from "lucide-react";

interface SlideBlueprintProps {
  slideId: number;
  lang: "ka" | "en";
}

export function SlideBlueprint({ slideId, lang }: SlideBlueprintProps) {
  const formattedNum = String(slideId).padStart(2, "0");

  switch (slideId) {
    case 1:
      return (
        <div id="blueprint-s1" className="flex flex-col justify-between h-full p-8 bg-[#0D1527] border border-cyan-500/20 text-cyan-400 rounded-xl min-h-[380px] relative font-mono select-none overflow-hidden">
          {/* Blueprint Grid Lines Accent */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
          
          <div className="flex justify-between items-center z-10">
            <span className="text-[10px] bg-cyan-950 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
              [S01 :: TITLE LAYER]
            </span>
            <span className="text-xs text-cyan-500/60 font-bold">GRID COMPLIANT</span>
          </div>

          <div className="my-auto text-center space-y-6 z-10">
            {/* Logo box */}
            <div className="w-16 h-16 border-2 border-dashed border-cyan-500/40 rounded mx-auto flex items-center justify-center bg-cyan-950/40">
              <span className="text-[10px] uppercase text-cyan-400 font-bold p-1 text-center">
                {lang === "ka" ? "ბრენდის ლოგო" : "Brand Logo"}
              </span>
            </div>

            <div className="space-y-2">
              <div className="h-10 w-3/4 bg-cyan-950/60 border border-cyan-500/30 mx-auto rounded flex items-center justify-center">
                <span className="text-xs font-black uppercase text-cyan-300">
                  {lang === "ka" ? "სტარტაპის სახელი" : "[STARTUP NAME]"}
                </span>
              </div>
              <div className="h-7 w-2/3 bg-cyan-950/30 border border-dashed border-cyan-500/20 mx-auto rounded flex items-center justify-center">
                <span className="text-[10px] text-cyan-400/80 uppercase">
                  {lang === "ka" ? "სლოგანი (მაქს. 5 სიტყვა)" : "[TAGLINE / VALUE STATEMENT - MAX 5 WORDS]"}
                </span>
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center text-[9px] text-cyan-500/50 z-10 border-t border-cyan-500/10 pt-4 font-bold">
            <span>© PITCHCRAFT FRAMEWORK</span>
            <span>BOTTOM METADATA LAYER</span>
          </div>
        </div>
      );

    case 2:
      return (
        <div id="blueprint-s2" className="flex flex-col justify-between h-full p-8 bg-[#0D1527] border border-cyan-500/20 text-cyan-400 rounded-xl min-h-[380px] relative font-mono select-none overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
          
          <div className="flex justify-between items-center z-10">
            <span className="text-[10px] bg-cyan-950 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
              [S02 :: SEED HOOK LAYER]
            </span>
            <span className="text-xs text-red-400/80 font-bold uppercase tracking-widest animate-pulse">[🔥 HIGH ATTENTION]</span>
          </div>

          <div className="my-auto space-y-4 z-10 max-w-xl">
            <span className="text-5xl text-cyan-500/25 block leading-none font-serif select-none">“</span>
            <div className="p-4 bg-cyan-950/40 border border-dashed border-cyan-500/30 rounded">
              <p className="text-[11px] text-cyan-300 leading-relaxed uppercase font-bold text-center">
                {lang === "ka" 
                  ? "გამხსნელი ემოციური განაცხადი ან შოკისმომგვრელი სტატისტიკური ციფრი, რომელიც 20 წამში იპყრობს ყურადღებას" 
                  : "SHOCKING MARKET STATISTIC OR EMOTIONAL STORY TO AWAKEN AUDIENCE EMPATHY WITHIN 20 SECONDS"}
              </p>
            </div>
            <div className="flex justify-end pr-2 text-cyan-400/60 text-[9px] uppercase font-bold">
              — {lang === "ka" ? "მაქსიმუმ 20-30 სიტყვა" : "MAXIMUM 20-30 WORDS"}
            </div>
          </div>

          <div className="flex items-center gap-3 z-10 bg-cyan-950/30 p-2 border border-cyan-500/15 rounded text-[10px] text-cyan-400/80 font-bold">
            <Maximize className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>{lang === "ka" ? "მიზანი: შეაჩერე ინვესტორის ტელეფონში ყურება პირველივე წამებში." : "OBJECTIVE: STOP investors from browsing phones."}</span>
          </div>
        </div>
      );

    case 3:
      return (
        <div id="blueprint-s3" className="flex flex-col justify-between h-full p-8 bg-[#0D1527] border border-cyan-500/20 text-cyan-400 rounded-xl min-h-[380px] relative font-mono select-none overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
          
          <div className="flex justify-between items-center z-10">
            <span className="text-[10px] bg-red-950 text-red-400 border border-red-500/20 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
              [S03 :: CORE PAIN MATRIX]
            </span>
            <span className="text-xs text-red-400 font-bold">ALERT CONTEXT</span>
          </div>

          <div className="my-auto z-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[1, 2, 3].map((num) => (
                <div key={num} className="p-4 bg-red-950/20 border border-red-500/20 rounded relative">
                  <div className="absolute top-2 right-2 flex items-center justify-center">
                    <AlertOctagon className="w-3.5 h-3.5 text-red-500" />
                  </div>
                  <span className="text-[9px] text-red-400/60 font-bold font-mono">PROBLEM_POINT_0{num}</span>
                  <div className="h-2 w-11/12 bg-red-500/20 rounded mt-3 shrink-0" />
                  <div className="h-2 w-4/5 bg-red-500/10 rounded mt-1.5 shrink-0" />
                  <p className="text-[9px] text-red-300 font-bold mt-4 uppercase">
                    {lang === "ka" ? `მკაფიო პრობლემა #0${num}` : `SEVERE PROBLEM #0${num}`}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="z-10 text-[10px] text-cyan-400 bg-cyan-950/40 p-2 border border-cyan-500/20 rounded text-center">
            ⚠️ {lang === "ka" ? "არ ჩაწეროთ 3-ზე მეტი პრობლემა! იპოვეთ ყველაზე რეალური ტკივილი." : "NEVER exceed 3 problem components! Focus on validated facts."}
          </div>
        </div>
      );

    case 4:
      return (
        <div id="blueprint-s4" className="flex flex-col justify-between h-full p-8 bg-[#0D1527] border border-cyan-500/20 text-cyan-400 rounded-xl min-h-[380px] relative font-mono select-none overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
          
          <div className="flex justify-between items-center z-10">
            <span className="text-[10px] bg-cyan-950 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
              [S04 :: CUSTOMER PORTRAITS]
            </span>
            <span className="text-xs text-cyan-500/60 font-bold">SEGMENT GRID</span>
          </div>

          <div className="my-auto z-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[1, 2, 3].map((num) => (
                <div key={num} className="p-4 bg-cyan-950/30 border border-cyan-500/20 rounded relative">
                  <div className="w-8 h-8 rounded-full border border-dashed border-cyan-500/30 shrink-0 bg-cyan-950 flex items-center justify-center font-bold text-xs">
                    C0{num}
                  </div>
                  <span className="text-[8px] text-cyan-500/50 font-bold block mt-3">TARGET_COHORT_0{num}</span>
                  <div className="h-2 w-11/12 bg-cyan-500/25 rounded mt-2" />
                  <p className="text-[9px] text-cyan-300 font-bold mt-4 uppercase">
                    {lang === "ka" ? `სამიზნე ჯგუფი #0${num}` : `DEMOGRAPHIC GROUP #0${num}`}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="z-10 text-[10px] text-cyan-400/70 text-center font-bold uppercase tracking-wider">
            🚫 {lang === "ka" ? "არასდროს თქვათ: 'ჩვენი კლიენტი ყველასია!'" : "NEVER CLAIM: 'everyone is our customer'"}
          </div>
        </div>
      );

    case 5:
      return (
        <div id="blueprint-s5" className="flex flex-col justify-between h-full p-8 bg-[#0D1527] border border-cyan-500/20 text-cyan-400 rounded-xl min-h-[380px] relative font-mono select-none overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
          
          <div className="flex justify-between items-center z-10">
            <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
              [S05 :: SOCIAL IMPACT FLOW]
            </span>
            <span className="text-xs text-emerald-400 font-bold">DOUBLE BOTTOM LINE</span>
          </div>

          <div className="my-auto z-10 space-y-4 max-w-lg mx-auto w-full">
            <div className="p-4 bg-emerald-950/20 border border-emerald-500/20 rounded text-center">
              <span className="text-[10px] text-emerald-400/50 font-bold block mb-1">MEASURABLE VALUE ACCLAIM</span>
              <p className="text-xs text-emerald-300 font-bold uppercase">
                {lang === "ka" 
                  ? "რა დადებითი სოციალური, თემური ან ეკოლოგიური ცვლილებები მოყვება ბიზნესის ზრდას?" 
                  : "WHAT MEASURABLE SOCIAL, COMMUNITY OR ECO ADVANTAGE UNFOLDS AS YOUR STARTUP SCALES?"}
              </p>
            </div>
            
            <div className="flex justify-between gap-3 text-[9px] uppercase font-bold">
              <div className="flex-1 bg-[#101F30] border border-cyan-500/10 p-2 text-center rounded">
                📈 {lang === "ka" ? "ადგილობრივი დასაქმება" : "Local Jobs Growth"}
              </div>
              <div className="flex-1 bg-[#101F30] border border-cyan-500/10 p-2 text-center rounded">
                🌱 {lang === "ka" ? "ეკო ეფექტი" : "Eco Stewardship"}
              </div>
            </div>
          </div>

          <div className="z-10 text-[10px] text-cyan-500/50 text-center font-bold">
            [THE SOCIAL MISSION REINFORCES AND ENHANCES FINANCIAL ATTRACTION]
          </div>
        </div>
      );

    case 6:
      return (
        <div id="blueprint-s6" className="flex flex-col justify-between h-full p-8 bg-[#0D1527] border border-cyan-500/20 text-cyan-400 rounded-xl min-h-[380px] relative font-mono select-none overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
          
          <div className="flex justify-between items-center z-10">
            <span className="text-[10px] bg-cyan-950 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
              [S06 :: SOLUTION PROTO MOCKUP]
            </span>
            <span className="text-xs text-cyan-500/60 font-bold">PRODUCT LAYER</span>
          </div>

          <div className="my-auto z-10 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-7 space-y-3">
              <span className="text-[8px] text-cyan-500/50 font-bold block mb-1">FEATURES_ARCHITECTURE</span>
              {[1, 2, 3].map((num) => (
                <div key={num} className="p-2 bg-cyan-950/20 border border-dashed border-cyan-500/15 rounded flex gap-2 items-center">
                  <div className="w-5 h-5 rounded bg-cyan-500/20 flex items-center justify-center font-bold text-[9px] text-cyan-300 shrink-0">
                    F{num}
                  </div>
                  <div className="flex-1">
                    <div className="h-1.5 w-1/2 bg-cyan-500/30 rounded inline-block" />
                    <p className="text-[9px] text-cyan-300 uppercase font-bold leading-none mt-1">
                      {lang === "ka" ? `აპლიკაციის ფუნქციონალი ${num}` : `App Core Feature 0${num}`}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="md:col-span-5 flex justify-center">
              <div className="w-28 h-40 bg-cyan-950/30 border-2 border-dashed border-cyan-500/30 rounded flex flex-col justify-between p-2 relative">
                <div className="w-10 h-2 bg-cyan-500/20 rounded mx-auto" />
                <div className="border border-dashed border-cyan-500/20 p-1 rounded text-center text-[7px] text-cyan-400/60 my-auto">
                  {lang === "ka" ? "მობილური ინტერფეისი" : "UI APP MOCKUP FRAME"}
                </div>
                <div className="h-5 bg-cyan-500/20 rounded" />
              </div>
            </div>
          </div>

          <div className="z-10 text-[9px] text-cyan-500/50 text-center font-bold">
            [YOUR SOLUTION MUST DIRECTLY UNLOCK THE GAPS IDENTIFIED IN S03 PROBLEM]
          </div>
        </div>
      );

    case 7:
      return (
        <div id="blueprint-s7" className="flex flex-col justify-between h-full p-8 bg-[#0D1527] border border-cyan-500/20 text-cyan-400 rounded-xl min-h-[380px] relative font-mono select-none overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
          
          <div className="flex justify-between items-center z-10">
            <span className="text-[10px] bg-cyan-950 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
              [S07 :: MARKET SIZING RATIOS]
            </span>
            <span className="text-xs text-cyan-500/60 font-bold">TAM SAM SOM</span>
          </div>

          <div className="my-auto z-10 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="p-2 border border-cyan-500/20 bg-cyan-500/5 rounded">
                <span className="text-[8px] text-cyan-500/50 block font-bold leading-none">TAM (GLOBAL POTENTIAL)</span>
                <span className="text-xs text-cyan-300 font-bold">TOTAL MARKET SIZE ($ VALUE)</span>
              </div>
              <div className="p-2 border border-cyan-500/25 bg-cyan-500/10 rounded ml-2">
                <span className="text-[8px] text-cyan-300/60 block font-bold leading-none">SAM (NATIONAL CAPABILITY)</span>
                <span className="text-xs text-cyan-200 font-bold">ADDRESSABLE REACHABLE SIZE</span>
              </div>
              <div className="p-2 border border-cyan-500/40 bg-cyan-500/20 rounded ml-4 border-l-2 border-l-cyan-400 animate-pulse">
                <span className="text-[8px] text-cyan-400 block font-bold leading-none">SOM (IMMEDIATE TARGET 1YR)</span>
                <span className="text-xs text-white font-bold">OBTAINABLE FOCUS GEOGRAPHY</span>
              </div>
            </div>

            <div className="p-4 border border-cyan-500/20 bg-cyan-950/20 rounded flex flex-col justify-between">
              <span className="text-[9px] text-cyan-400/50 font-bold uppercase block mb-1">PROVEN GROWTH TREND</span>
              <div className="h-10 border-b border-cyan-500/20 flex items-end">
                <svg className="w-full h-8" viewBox="0 0 100 40">
                  <path d="M0 38 Q 30 35, 50 20 T 100 2" fill="none" stroke="#22d3ee" strokeWidth="2" strokeDasharray="3,3" />
                  <circle cx="100" cy="2" r="3" fill="#22d3ee" />
                </svg>
              </div>
              <p className="text-[10px] text-cyan-300 uppercase font-bold mt-2 leading-tight">
                {lang === "ka" ? "ჩაწერეთ ბაზრის ზრდის პროცენტი ექსპერტული წყაროდან" : "DUE DILIGENCE: CITE RELIABLE MARKET DATABASES"}
              </p>
            </div>
          </div>

          <div className="z-10 text-[9px] text-cyan-500/50 text-center font-bold">
            [NEVER PUT GUESSTIMATED TRIVIAL NUMBERS WITHOUT DOCUMENTING ORIGINS]
          </div>
        </div>
      );

    case 8:
      return (
        <div id="blueprint-s8" className="flex flex-col justify-between h-full p-8 bg-[#0D1527] border border-cyan-500/20 text-cyan-400 rounded-xl min-h-[380px] relative font-mono select-none overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
          
          <div className="flex justify-between items-center z-10">
            <span className="text-[10px] bg-[#1a1b35] text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
              [S08 :: MONEY ENGINE]
            </span>
            <span className="text-xs text-indigo-400 font-bold uppercase tracking-wide">REVENUE PIPES</span>
          </div>

          <div className="my-auto z-10 grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2].map((num) => (
              <div key={num} className="p-4 bg-indigo-950/20 border border-indigo-500/20 rounded relative">
                <div className="absolute top-2 right-2">
                  <DollarSign className="w-4 h-4 text-indigo-400" />
                </div>
                <span className="text-[8px] text-indigo-400/60 block font-bold leading-none">MONETIZATION_STREAM_0{num}</span>
                <div className="h-1.5 w-1/2 bg-indigo-500/20 rounded mt-2" />
                <p className="text-[10px] text-indigo-300 font-bold mt-4 uppercase">
                  {lang === "ka" ? `საკომისიო ან სააბონენტო შემოსავალი #0${num}` : `PRICING & REVENUE SCHEME #0${num}`}
                </p>
              </div>
            ))}
          </div>

          <div className="z-10 text-[9px] text-cyan-500/50 text-center font-bold">
            [SOCIALLY RESPONSIBLE PRICING CONVEYS IMMEDIATE MARKET PERVASIVENESS]
          </div>
        </div>
      );

    case 9:
      return (
        <div id="blueprint-s9" className="flex flex-col justify-between h-full p-8 bg-[#0D1527] border border-cyan-500/20 text-cyan-400 rounded-xl min-h-[380px] relative font-mono select-none overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
          
          <div className="flex justify-between items-center z-10">
            <span className="text-[10px] bg-cyan-950 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
              [S09 :: COMPETITORS MATRIX]
            </span>
            <span className="text-xs text-red-400/80 font-bold">RIVAL ANALYSIS</span>
          </div>

          <div className="my-auto z-10 grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2].map((num) => (
              <div key={num} className="p-4 bg-red-950/25 border border-red-500/20 rounded relative">
                <span className="text-[8px] text-red-400/50 block font-bold leading-none">RIVAL_INCUMBENTS_0{num}</span>
                <span className="absolute top-2 right-2 text-red-500/70 text-[9px] font-bold">COMP_0{num}</span>
                <div className="h-1.5 w-1/3 bg-red-500/10 rounded mt-2" />
                <p className="text-[10px] text-red-300 font-bold mt-4 uppercase">
                  {lang === "ka" ? `კონკურენტის სისუსტე` : `COMPETITOR FRAGILITY & WEAKNESS`}
                </p>
              </div>
            ))}
          </div>

          <div className="z-10 text-[9px] text-cyan-500/70 text-center font-bold bg-cyan-950/30 p-2 rounded border border-cyan-500/10">
            🚫 {lang === "ka" ? "არასდროს თქვათ 'კონკურენტი არ გვყავს'. ალტერნატიული გზაც კი კონკურენტია." : "NEVER CLAIME 'NO COMPETITORS'. Manual workarounds are active rivals."}
          </div>
        </div>
      );

    case 10:
      return (
        <div id="blueprint-s10" className="flex flex-col justify-between h-full p-8 bg-[#0D1527] border border-cyan-500/20 text-cyan-400 rounded-xl min-h-[380px] relative font-mono select-none overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
          
          <div className="flex justify-between items-center z-10">
            <span className="text-[10px] bg-cyan-950 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
              [S10 :: DEFENSIVE ADVANTAGES]
            </span>
            <span className="text-xs text-cyan-500/60 font-bold">DIFFERENTIATORS MATRIX</span>
          </div>

          <div className="my-auto z-10">
            <table className="w-full text-left text-[10px] text-cyan-400 bg-cyan-950/20 border border-cyan-500/20 rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-cyan-950/60 border-b border-cyan-500/30 font-bold">
                  <th className="p-2">[COMPETITIVE VECTORS]</th>
                  <th className="p-2 text-white font-black">[YOU]</th>
                  <th className="p-2">[RIVALS]</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-cyan-500/10">
                  <td className="p-2 text-cyan-400/85">FEATURE_MATRIX_VARIABLE_01</td>
                  <td className="p-2 text-white font-bold">✓ (YES)</td>
                  <td className="p-2 text-cyan-500/40">✕ (NO)</td>
                </tr>
                <tr>
                  <td className="p-2 text-cyan-400/85">FEATURE_MATRIX_VARIABLE_02</td>
                  <td className="p-2 text-white font-bold">✓ (YES)</td>
                  <td className="p-2 text-cyan-500/40">✕ (NO)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="z-10 text-[9px] text-cyan-500/50 text-center font-bold">
            [PROVE A SECURE REVENUE BARRIER OR ADVANCED FIRST MOVER MOAT]
          </div>
        </div>
      );

    case 11:
      return (
        <div id="blueprint-s11" className="flex flex-col justify-between h-full p-8 bg-[#0D1527] border border-cyan-500/20 text-cyan-400 rounded-xl min-h-[380px] relative font-mono select-none overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
          
          <div className="flex justify-between items-center z-10">
            <span className="text-[10px] bg-cyan-950 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
              [S11 :: TRACTION TIMELINE LAYER]
            </span>
            <span className="text-xs text-cyan-400 font-bold uppercase tracking-wider">VALIDATION STAGES</span>
          </div>

          <div className="my-auto z-10 relative border-l-2 border-dashed border-cyan-500/30 pl-4 ml-6 space-y-4">
            {[1, 2].map((num) => (
              <div key={num} className="relative">
                <div className="absolute -left-[23px] top-1 w-3 h-3 bg-cyan-950 border-2 border-cyan-400 rounded-full" />
                <span className="text-[8px] text-cyan-400/50 block font-bold leading-none">MILESTONE_0{num}</span>
                <p className="text-[10px] text-cyan-300 font-bold tracking-tight uppercase mt-1">
                  {lang === "ka" ? `მიღწეული შედეგი და პროგრესი #0${num}` : `PRACTICAL PROGRESS & PROVEN METRIC #0${num}`}
                </p>
              </div>
            ))}
          </div>

          <div className="z-10 text-[10px] text-cyan-400 bg-cyan-950/40 p-2 border border-cyan-500/10 rounded text-center">
            🔔 {lang === "ka" ? "პროგრესი ყოველთვის ილაპარაკებს იდეაზე ხმამაღლა! აჩვენეთ რეალური ციფრები." : "PROGRESS SPEAKS LOUDER THAN IDEAS! Outline LOIs, beta pilots, or transaction metrics."}
          </div>
        </div>
      );

    case 12:
      return (
        <div id="blueprint-s12" className="flex flex-col justify-between h-full p-8 bg-[#0D1527] border border-cyan-500/20 text-cyan-400 rounded-xl min-h-[380px] relative font-mono select-none overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
          
          <div className="flex justify-between items-center z-10">
            <span className="text-[10px] bg-[#1a1b35] text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
              [S12 :: EXPENDITURE SPREADS]
            </span>
            <span className="text-xs text-indigo-400 font-bold uppercase">CAPITAL REQUESTASK</span>
          </div>

          <div className="my-auto z-10 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-indigo-950/20 border border-indigo-500/30 rounded flex flex-col justify-center">
              <span className="text-[9px] text-indigo-400/50 block font-bold">FUNDING_REQUEST_VOLUME</span>
              <div className="h-6 w-full bg-indigo-500/25 border border-dashed border-indigo-500/40 rounded mt-2 flex items-center justify-center font-bold text-white text-xs">
                {lang === "ka" ? "თანხის მოთხოვნა (გრანტი/ინვესტიცია)" : "[TOTAL ASK AMOUNT]"}
              </div>
            </div>

            <div className="space-y-1.5 justify-center flex flex-col">
              <div className="h-4 bg-indigo-500/30 rounded flex items-center justify-between px-2 text-[8px] text-white">
                <span>R&D DEVELOPMENTS</span>
                <span className="font-bold">35%</span>
              </div>
              <div className="h-4 bg-indigo-500/20 rounded flex items-center justify-between px-2 text-[8px] text-white">
                <span>ACQUISITION BUDGETS</span>
                <span className="font-bold">45%</span>
              </div>
              <div className="h-4 bg-indigo-500/10 rounded flex items-center justify-between px-2 text-[8px] text-white">
                <span>OPERATIONAL SUPPLIES</span>
                <span className="font-bold">20%</span>
              </div>
            </div>
          </div>

          <div className="z-10 text-[9px] text-indigo-400/60 text-center font-bold bg-[#1a1b35]/20 p-2 border border-indigo-500/20 rounded-lg">
            [ALWAYS TIE THE ASK TO A REASONABLE RUNWAY (E.G. 12-18 ROADMAP MONTHS)]
          </div>
        </div>
      );

    case 13:
      return (
        <div id="blueprint-s13" className="flex flex-col justify-between h-full p-8 bg-[#0D1527] border border-cyan-500/20 text-cyan-400 rounded-xl min-h-[380px] relative font-mono select-none overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
          
          <div className="flex justify-between items-center z-10">
            <span className="text-[10px] bg-cyan-950 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
              [S13 :: DESIGNATION CHEMISTRY]
            </span>
            <span className="text-xs text-cyan-500/60 font-bold uppercase">FOUNDING TEAM</span>
          </div>

          <div className="my-auto z-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[1, 2, 3].map((num) => (
                <div key={num} className="p-3 bg-cyan-950/20 border border-dashed border-cyan-500/20 rounded text-center">
                  <div className="w-10 h-10 rounded-full border border-dashed border-cyan-500/40 bg-cyan-950 mx-auto shrink-0 flex items-center justify-center font-bold text-xs text-cyan-400">
                    AV0{num}
                  </div>
                  <span className="text-[8px] text-cyan-500/50 block mt-2 font-bold leading-none">FOUNDER_ROLE_0{num}</span>
                  <p className="text-[9px] text-cyan-300 font-bold uppercase mt-1">
                    {num === 1 ? "CEO / Hustler" : num === 2 ? "CTO / Hacker" : "CMO / Hipster"}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="z-10 text-[9px] text-cyan-500/50 text-center font-bold">
            [INVESTORS BET ON THE RESILIENCE AND BALANCED SKILL SETS OF EARLY FOUNDERS]
          </div>
        </div>
      );

    case 14:
      return (
        <div id="blueprint-s14" className="flex flex-col justify-between h-full p-8 bg-[#0D1527] border border-cyan-500/20 text-cyan-400 rounded-xl min-h-[380px] relative font-mono select-none overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
          
          <div className="flex justify-between items-center z-10">
            <span className="text-[10px] bg-[#1a1b35] text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
              [S14 :: ACTION WRAP-UP CLOSING]
            </span>
            <span className="text-xs text-cyan-400 font-bold">GRID COMPLIANT</span>
          </div>

          <div className="my-auto text-center space-y-4 z-10 max-w-sm mx-auto w-full">
            <div className="p-3 bg-[#1a1b35]/20 border border-indigo-500/20 rounded">
              <span className="text-[8px] text-indigo-400/50 font-bold block mb-1">CALL_TO_ACTION_MOTTO</span>
              <p className="text-xs font-black uppercase text-indigo-300">
                {lang === "ka" ? "მადლობა ყურადღებისთვის და საკონტაქტო ლინკი" : "THANK YOU & POWERFUL CLOSING CTA STATEMENT"}
              </p>
            </div>

            <div className="flex justify-center items-center gap-1.5 p-2 bg-cyan-950/20 border border-dashed border-cyan-500/20 rounded">
              <QrCode className="w-5 h-5 text-cyan-400" />
              <span className="text-[9px] font-bold uppercase text-cyan-400/80">{lang === "ka" ? "მიაბით QR კოდი" : "[ADD PROTOTYPE QR CODE LINK]"}</span>
            </div>
          </div>

          <div className="flex justify-between items-center text-[9px] text-cyan-500/50 z-10 font-bold">
            <span>contact@startup.ge</span>
            <span>+995 599 ...</span>
          </div>
        </div>
      );

    default:
      return null;
  }
}
