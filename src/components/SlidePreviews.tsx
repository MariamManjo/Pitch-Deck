import React from "react";
import { 
  Sparkles, 
  TrendingUp, 
  Target, 
  Users, 
  Globe, 
  Smartphone, 
  DollarSign, 
  Grid, 
  Check, 
  X, 
  Calendar, 
  PieChart as PieIcon, 
  Mail, 
  Phone, 
  ArrowRight, 
  CheckCircle, 
  Award,
  ShieldAlert,
  Heart
} from "lucide-react";
import { PitchDeckData } from "../types";

interface SlidePreviewProps {
  slideId: number;
  deck: PitchDeckData;
}

export function SlidePreviews({ slideId, deck }: SlidePreviewProps) {
  // Format slide number helper
  const formattedNum = String(slideId).padStart(2, "0");

  switch (slideId) {
    case 1:
      return (
        <div className="flex flex-col justify-center items-center h-full text-center p-12 bg-[#0A0A0A] border border-white/10 text-white rounded-xl relative overflow-hidden shadow-2xl min-h-[380px]">
          {/* Large Decorative Number background */}
          <div className="absolute top-[-40px] left-[-20px] text-[24vw] font-black text-white/5 pointer-events-none italic select-none font-sans uppercase">
            {formattedNum}
          </div>

          <div className="z-10 max-w-2xl px-4">
            <span className="inline-block py-1 px-4 bg-indigo-600 text-white rounded-full text-[10px] font-extrabold uppercase tracking-[0.3em] mb-8">
              Startup Pitch Masterclass
            </span>
            
            <h1 className="text-5xl md:text-6xl font-black tracking-tighter uppercase mb-4 font-sans text-white">
              {deck.startupName}
            </h1>
            
            <div className="h-[2px] w-32 bg-indigo-500 mx-auto my-6" />
            
            <h2 className="text-xl md:text-2xl text-transparent text-stroke-white-bold font-black uppercase tracking-tight max-w-xl mx-auto leading-tight italic">
              {deck.tagline}
            </h2>
          </div>
          
          <div className="absolute bottom-6 text-white/30 text-[10px] uppercase tracking-widest font-mono">
            {deck.startupName.toLowerCase().replace(/[^a-z0-9]/g, "")}.io • ADVANCED STAGE
          </div>
        </div>
      );

    case 2:
      return (
        <div className="flex flex-col justify-between h-full p-10 bg-[#0A0A0A] border border-white/10 text-white rounded-xl relative overflow-hidden min-h-[380px]">
          {/* Large Decorative Number background */}
          <div className="absolute top-[-40px] left-[-20px] text-[24vw] font-black text-white/5 pointer-events-none italic select-none font-sans uppercase">
            {formattedNum}
          </div>
          
          <div className="absolute top-12 left-10 text-indigo-500/10 text-9xl font-serif select-none pointer-events-none uppercase">
            “
          </div>
          
          <div className="relative z-10">
            <span className="flex items-center gap-1.5 text-[10px] font-bold text-indigo-500 uppercase tracking-[0.3em] mb-8">
              <Sparkles className="w-3.5 h-3.5 text-indigo-500" /> Opening Hook • გამხსნელი
            </span>
            
            <h1 className="text-2xl md:text-3xl font-black text-slate-100 leading-snug font-sans max-w-2xl uppercase tracking-tight">
              {deck.hook}
            </h1>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mt-8 pt-6 border-t border-white/10">
            <div className="flex items-center gap-4">
              <div className="relative w-12 h-12 flex items-center justify-center">
                <svg className="w-12 h-12 transform -rotate-90">
                  <circle cx="24" cy="24" r="20" stroke="rgba(255,255,255,0.05)" strokeWidth="4" fill="transparent" />
                  <circle cx="24" cy="24" r="20" stroke="#6366f1" strokeWidth="4" fill="transparent" strokeDasharray="125" strokeDashoffset="40" className="animate-pulse" />
                </svg>
                <span className="absolute text-[10px] font-mono text-indigo-400 font-bold">30s</span>
              </div>
              <div>
                <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Focus window</p>
                <p className="text-xs text-indigo-400 font-bold uppercase tracking-wider">Investors watch hooks with high attention</p>
              </div>
            </div>
          </div>
        </div>
      );

    case 3:
      return (
        <div className="flex flex-col justify-between h-full p-8 bg-[#0A0A0A] border border-white/10 text-white rounded-xl min-h-[380px] relative overflow-hidden">
          {/* Large Decorative Number background */}
          <div className="absolute top-[-40px] left-[-20px] text-[24vw] font-black text-white/5 pointer-events-none italic select-none font-sans uppercase">
            {formattedNum}
          </div>

          <div className="relative z-10">
            <span className="flex items-center gap-1.5 text-[10px] font-bold text-red-500 uppercase tracking-[0.3em] mb-8">
              <ShieldAlert className="w-4 h-4 text-red-500 animate-pulse" /> The Core Problem • პრობლემა
            </span>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {deck.problemPoints.map((point, index) => (
                <div key={index} id={`prob-card-${index}`} className="p-5 bg-white/5 border border-white/10 hover:border-red-500/40 rounded-lg transition-all duration-300">
                  <div className="text-[10px] font-mono font-bold text-red-500 uppercase tracking-widest mb-3">PROBLEM 0{index + 1}</div>
                  <p className="text-xs font-medium text-slate-300 leading-relaxed font-sans">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 mt-6 flex items-center justify-between bg-red-950/20 p-3 rounded border border-red-500/20 text-[11px] text-red-400">
            <p className="font-bold uppercase tracking-wider">🎯 High stakes definition:</p> <span>A startup is evaluated purely on the absolute severity of the gap.</span>
          </div>
        </div>
      );

    case 4:
      return (
        <div className="flex flex-col justify-between h-full p-8 bg-[#0A0A0A] border border-white/10 text-white rounded-xl min-h-[380px] relative overflow-hidden">
          {/* Large Decorative Number background */}
          <div className="absolute top-[-40px] left-[-20px] text-[24vw] font-black text-white/5 pointer-events-none italic select-none font-sans uppercase">
            {formattedNum}
          </div>

          <div className="relative z-10">
            <span className="flex items-center gap-1.5 text-[10px] font-bold text-indigo-500 uppercase tracking-[0.3em] mb-8">
              <Users className="w-4 h-4 text-indigo-500" /> Target Segments • მომხმარებელი
            </span>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {deck.customerSegments.map((cs, index) => (
                <div key={index} id={`cust-card-${index}`} className="p-5 bg-white/5 border border-white/10 hover:border-indigo-500/30 rounded-lg transition-all">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-500/10 text-indigo-400 font-extrabold text-xs flex items-center justify-center font-mono border border-indigo-500/20">
                      0{index + 1}
                    </div>
                    <h3 className="text-xs font-black text-white uppercase tracking-tight font-sans">
                      {cs.segment}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {cs.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 mt-4 text-[10px] text-white/40 uppercase tracking-widest flex items-center justify-between border-t border-white/5 pt-4">
            <span>Verified Customer Profile</span>
            <span className="font-bold text-indigo-400">Validated Cohorts ✓</span>
          </div>
        </div>
      );

    case 5:
      return (
        <div className="flex flex-col justify-between h-full p-8 bg-[#0A0A0A] border border-white/10 text-white rounded-xl min-h-[380px] relative overflow-hidden">
          {/* Large Decorative Number background */}
          <div className="absolute top-[-40px] left-[-20px] text-[24vw] font-black text-white/5 pointer-events-none italic select-none font-sans uppercase">
            {formattedNum}
          </div>

          <div className="relative z-10">
            <span className="flex items-center gap-1.5 text-[10px] font-bold text-indigo-500 uppercase tracking-[0.3em] mb-8">
              <Heart className="w-4 h-4 text-indigo-500" /> Community & Impact • სოციალური მისია
            </span>
            
            <div className="max-w-2xl">
              <div className="p-6 bg-white/5 border border-white/10 rounded-xl hover:border-indigo-500/30 transition-all duration-300">
                <h3 className="text-xs font-mono font-bold text-indigo-500 uppercase tracking-widest mb-3">
                  The Double-Bottom Line advantage
                </h3>
                <p className="text-base text-slate-100 leading-snug font-sans font-light uppercase tracking-tight">
                  {deck.socialImpact}
                </p>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-6 flex flex-wrap gap-2">
            <span className="py-1 px-3 bg-white/5 border border-white/10 text-white text-[9px] font-mono font-bold uppercase tracking-wider rounded">
              Local Jobs Counter
            </span>
            <span className="py-1 px-3 bg-white/5 border border-white/10 text-white text-[9px] font-mono font-bold uppercase tracking-wider rounded">
              Eco Stewardship
            </span>
            <span className="py-1 px-3 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[9px] font-mono font-bold uppercase tracking-wider rounded">
              Economic Decentralization
            </span>
          </div>
        </div>
      );

    case 6:
      return (
        <div className="flex flex-col justify-between h-full p-8 bg-[#0A0A0A] border border-white/10 text-white rounded-xl min-h-[380px] relative overflow-hidden">
          {/* Large Decorative Number background */}
          <div className="absolute top-[-40px] left-[-20px] text-[24vw] font-black text-white/5 pointer-events-none italic select-none font-sans uppercase">
            {formattedNum}
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Left Description columns */}
            <div className="md:col-span-7">
              <span className="flex items-center gap-1.5 text-[10px] font-bold text-indigo-500 uppercase tracking-[0.3em] mb-6">
                <Smartphone className="w-4 h-4 text-indigo-500" /> Product Engine Solution • გადაჭრის გზა
              </span>
              
              <div className="space-y-4">
                {deck.solutionFeatures.map((feat, index) => (
                  <div key={index} id={`sol-feature-${index}`} className="flex gap-3">
                    <div className="w-6 h-6 rounded bg-indigo-500/10 text-indigo-400 text-xs font-bold flex items-center justify-center font-mono mt-0.5 shrink-0 border border-indigo-500/20">
                      C{index + 1}
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-white font-sans uppercase tracking-[0.1em] mb-1">
                        {feat.feature}
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Mini App Interface Mockups matching the bold theme style */}
            <div className="md:col-span-5 flex justify-center">
              <div className="w-44 h-64 bg-black rounded-xl border border-white/15 relative shadow-2xl p-3 flex flex-col justify-between text-slate-300">
                <div className="absolute top-1.5 left-1/2 -translateX-1/2 w-14 h-3 bg-neutral-900 rounded-full border border-white/5" />
                
                {/* Mobile Header */}
                <div className="flex justify-between items-center mt-3 pt-1 border-b border-white/10 pb-1.5">
                  <span className="text-[9px] font-black uppercase text-indigo-400">{deck.startupName}</span>
                  <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-ping" />
                </div>
                
                {/* Feed simulation */}
                <div className="flex-1 my-2 flex flex-col gap-2 overflow-hidden">
                  <div className="bg-white/5 p-1.5 rounded-lg text-[8px] border border-white/5">
                    <div className="font-bold text-white uppercase mb-0.5">🚀 Core Module Live</div>
                    <div className="text-slate-400 line-clamp-2">Direct routing algorithms initializing across region hubs.</div>
                  </div>
                  <div className="bg-white/5 p-1.5 rounded-lg text-[8px] border border-white/5">
                    <div className="font-bold text-indigo-400 uppercase mb-0.5">📊 Delivery Efficiency</div>
                    <div className="w-full bg-white/10 h-1.5 rounded overflow-hidden mt-1">
                      <div className="bg-indigo-500 h-full w-4/5" />
                    </div>
                  </div>
                </div>

                {/* Submit button on phone mock */}
                <div className="w-full py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-[8px] text-center rounded uppercase tracking-wider">
                  Launch Command
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 7:
      return (
        <div className="flex flex-col justify-between h-full p-8 bg-[#0A0A0A] border border-white/10 text-white rounded-xl min-h-[380px] relative overflow-hidden">
          {/* Large Decorative Number background */}
          <div className="absolute top-[-40px] left-[-20px] text-[24vw] font-black text-white/5 pointer-events-none italic select-none font-sans uppercase">
            {formattedNum}
          </div>

          <div className="relative z-10">
            <span className="flex items-center gap-1.5 text-[10px] font-bold text-indigo-500 uppercase tracking-[0.3em] mb-6">
              <Globe className="w-4 h-4 text-indigo-500" /> Market Scalability • TAM SAM SOM
            </span>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              {/* Sizing circles nesting blocks representation */}
              <div className="space-y-3">
                <div className="p-3 bg-white/5 border border-white/10 rounded flex gap-4 items-center">
                  <div className="w-8 h-8 rounded bg-white/10 text-white font-black text-xs flex items-center justify-center font-mono">TAM</div>
                  <div>
                    <h4 className="text-[9px] font-bold text-white/50 uppercase tracking-widest">Total Addressable Market</h4>
                    <p className="text-sm font-black text-white font-mono uppercase">{deck.marketTam}</p>
                  </div>
                </div>

                <div className="p-3 bg-white/5 border border-indigo-500/20 rounded flex gap-4 items-center ml-4 border-l-2 border-l-indigo-500">
                  <div className="w-8 h-8 rounded bg-indigo-500/10 text-indigo-400 font-black text-xs flex items-center justify-center font-mono animate-pulse">SAM</div>
                  <div>
                    <h4 className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest">Serviceable Addressable Market</h4>
                    <p className="text-sm font-black text-indigo-400 font-mono uppercase">{deck.marketSam}</p>
                  </div>
                </div>

                <div className="p-3 bg-white/5 border border-indigo-500/40 rounded flex gap-4 items-center ml-8 border-l-4 border-l-indigo-400">
                  <div className="w-8 h-8 rounded bg-indigo-505/20 text-indigo-300 font-black text-xs flex items-center justify-center font-mono">SOM</div>
                  <div>
                    <h4 className="text-[9px] font-bold text-indigo-300 uppercase tracking-widest tab-width">Serviceable Obtainable (Target)</h4>
                    <p className="text-sm font-black text-indigo-300 font-mono uppercase">{deck.marketSom}</p>
                  </div>
                </div>
              </div>

              {/* Graphic Growth Representation */}
              <div className="p-5 bg-white/5 border border-white/10 rounded-lg flex flex-col justify-between h-44">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="text-[9px] font-bold text-white/40 uppercase tracking-widest">Growth projections</h4>
                  <span className="text-[10px] text-indigo-400 font-mono font-bold flex items-center"><TrendingUp className="w-3.5 h-3.5 mr-1" /> High Velocity</span>
                </div>
                
                <p className="text-xs text-slate-300 leading-relaxed font-sans mb-3">
                  {deck.marketGrowth}
                </p>

                {/* SVG minimal graph line illustrating TAM-SAM-SOM capture curves */}
                <div className="h-14 w-full flex items-end">
                  <svg className="w-full h-12" viewBox="0 0 100 40">
                    <path d="M0 38 Q 30 35, 50 20 T 100 2" fill="none" stroke="#6366f1" strokeWidth="2.5" />
                    <line x1="0" y1="38" x2="100" y2="38" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                    <circle cx="50" cy="20" r="3" fill="#818cf8" />
                    <circle cx="100" cy="2" r="3" fill="#6366f1" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 8:
      return (
        <div className="flex flex-col justify-between h-full p-8 bg-[#0A0A0A] border border-white/10 text-white rounded-xl min-h-[380px] relative overflow-hidden">
          {/* Large Decorative Number background */}
          <div className="absolute top-[-40px] left-[-20px] text-[24vw] font-black text-white/5 pointer-events-none italic select-none font-sans uppercase">
            {formattedNum}
          </div>

          <div className="relative z-10">
            <span className="flex items-center gap-1.5 text-[10px] font-bold text-indigo-500 uppercase tracking-[0.3em] mb-6">
              <DollarSign className="w-4 h-4 text-indigo-500" /> Money Machinery • ბიზნეს მოდელი
            </span>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {deck.revenueModel.map((model, index) => (
                <div key={index} id={`rev-card-${index}`} className="p-5 bg-white/5 border border-white/10 rounded-lg relative hover:border-indigo-500/30 transition-all">
                  <div className="w-9 h-9 rounded bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-extrabold font-mono text-xs mb-3">
                    0{index + 1}
                  </div>
                  <h3 className="text-xs font-black text-white font-sans mb-1.5 uppercase tracking-wide">
                    {model.channel}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {model.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 mt-6 p-4 bg-indigo-950/20 border border-indigo-500/20 rounded-lg flex flex-col sm:flex-row gap-2 items-start sm:items-center justify-between text-xs text-slate-200">
            <strong className="uppercase tracking-widest text-[9px] text-indigo-400">Scale Strategy:</strong>
            <span className="font-mono text-white font-bold">{deck.revenueForecast}</span>
          </div>
        </div>
      );

    case 9:
      return (
        <div className="flex flex-col justify-between h-full p-8 bg-[#0A0A0A] border border-white/10 text-white rounded-xl min-h-[380px] relative overflow-hidden">
          {/* Large Decorative Number background */}
          <div className="absolute top-[-40px] left-[-20px] text-[24vw] font-black text-white/5 pointer-events-none italic select-none font-sans uppercase">
            {formattedNum}
          </div>

          <div className="relative z-10">
            <span className="flex items-center gap-1.5 text-[10px] font-bold text-indigo-500 uppercase tracking-[0.3em] mb-6">
              <Grid className="w-4 h-4 text-indigo-500" /> Competitive Rivals • კონკურენტები
            </span>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans">
              {deck.competitors.map((comp, index) => (
                <div key={index} id={`comp-card-${index}`} className="p-5 bg-[#000] border border-white/10 rounded-lg relative hover:border-indigo-500/20 transition-all">
                  <div className="absolute top-4 right-4 bg-red-500/15 text-red-400 text-[9px] font-mono px-2 py-0.5 rounded font-extrabold uppercase tracking-wider">
                    Competitor 0{index + 1}
                  </div>
                  <h3 className="text-xs font-black text-white uppercase tracking-wider mb-2 font-mono">
                    {comp.name}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed pr-8 pt-1">
                    {comp.weakness}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 mt-4 text-[10px] text-white/40 uppercase tracking-widest flex items-center justify-between">
            <span>Market positioning mapping</span>
            <span className="text-indigo-400 font-extrabold uppercase text-[9px]">Unfair Advantage points identified ✓</span>
          </div>
        </div>
      );

    case 10:
      return (
        <div className="flex flex-col justify-between h-full p-8 bg-[#0A0A0A] border border-white/10 text-white rounded-xl min-h-[380px] relative overflow-hidden">
          {/* Large Decorative Number background */}
          <div className="absolute top-[-40px] left-[-20px] text-[24vw] font-black text-white/5 pointer-events-none italic select-none font-sans uppercase">
            {formattedNum}
          </div>

          <div className="relative z-10 overflow-x-auto">
            <span className="flex items-center gap-1.5 text-[10px] font-bold text-indigo-500 uppercase tracking-[0.3em] mb-6">
              <CheckCircle className="w-4 h-4 text-indigo-100" /> Competitive Advantage Moat • უპირატესობა
            </span>
            
            <table className="w-full text-left text-xs text-slate-300">
              <thead>
                <tr className="border-b border-white/10 pb-2 text-white/50 font-bold uppercase tracking-widest text-[9px]">
                  <th className="py-2">Comparative Advantage Factors</th>
                  <th className="py-2 text-indigo-400 font-sans font-black uppercase tracking-wider">{deck.startupName}</th>
                  <th className="py-2">Traditional Incumbents</th>
                  <th className="py-2">Manual Workarounds</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {deck.competitiveAdvantages.map((adv, index) => (
                  <tr key={index} className="hover:bg-white/5 transition-all">
                    <td className="py-3 font-medium text-slate-200 uppercase tracking-tight text-xs">{adv}</td>
                    <td className="py-3 text-indigo-400">
                      <div className="w-6 h-6 bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 rounded flex items-center justify-center font-bold">
                        <Check className="w-4 h-4" />
                      </div>
                    </td>
                    <td className="py-3 text-slate-500">
                      {index === 0 ? (
                        <div className="w-6 h-6 bg-white/10 text-white/40 rounded flex items-center justify-center">
                          <Check className="w-4 h-4" />
                        </div>
                      ) : (
                        <div className="w-6 h-6 bg-red-500/10 text-red-500/40 rounded flex items-center justify-center">
                          <X className="w-4 h-4" />
                        </div>
                      )}
                    </td>
                    <td className="py-3 text-slate-500">
                      <div className="w-6 h-6 bg-red-500/10 text-red-500/40 rounded flex items-center justify-center">
                        <X className="w-4 h-4" />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

    case 11:
      return (
        <div className="flex flex-col justify-between h-full p-8 bg-[#0A0A0A] border border-white/10 text-white rounded-xl min-h-[380px] relative overflow-hidden">
          {/* Large Decorative Number background */}
          <div className="absolute top-[-40px] left-[-20px] text-[24vw] font-black text-white/5 pointer-events-none italic select-none font-sans uppercase">
            {formattedNum}
          </div>

          <div className="relative z-10">
            <span className="flex items-center gap-1.5 text-[10px] font-bold text-indigo-500 uppercase tracking-[0.3em] mb-6">
              <Calendar className="w-4 h-4 text-indigo-500" /> Performance Runway Traction • პროგრესი
            </span>

            {/* Timeline node structure in bold typography design */}
            <div className="relative border-l border-white/10 pl-6 ml-3 space-y-6">
              {deck.milestones.map((milestone, index) => (
                <div key={index} id={`milestone-${index}`} className="relative">
                  <div className="absolute -left-[31px] top-1 w-4 h-4 rounded bg-[#0A0A0A] border border-indigo-500 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-ping" />
                  </div>
                  <div className="p-4 bg-white/5 border border-white/10 rounded-lg">
                    <span className="text-[9px] font-mono font-bold text-indigo-400 uppercase tracking-widest block">Validation Phase 0{index + 1}</span>
                    <p className="text-xs text-white mt-1.5 font-sans leading-relaxed">
                      {milestone}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 12:
      return (
        <div className="flex flex-col justify-between h-full p-8 bg-[#0A0A0A] border border-white/10 text-white rounded-xl min-h-[380px] relative overflow-hidden">
          {/* Large Decorative Number background */}
          <div className="absolute top-[-40px] left-[-20px] text-[24vw] font-black text-white/5 pointer-events-none italic select-none font-sans uppercase">
            {formattedNum}
          </div>

          <div className="relative z-10">
            <span className="flex items-center gap-1.5 text-[10px] font-bold text-indigo-500 uppercase tracking-[0.3em] mb-6">
              <PieIcon className="w-4 h-4 text-indigo-500" /> Capital Allocation Ask • ინვესტიცია
            </span>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <span className="block text-[10px] uppercase text-white/40 tracking-widest mb-1">TOTAL ASK SIZE</span>
                <h3 className="text-3xl font-black text-white font-sans tracking-tight leading-snug mb-4">
                  {deck.investmentAsk}
                </h3>
                
                {/* Simulated Stack diagram of Allocation percentages */}
                <div className="w-full flex h-6 bg-white/5 rounded-full overflow-hidden border border-white/10">
                  {deck.investmentAllocation.map((alloc, idx) => {
                    const colors = ["bg-indigo-600", "bg-indigo-400", "bg-indigo-300", "bg-slate-400"];
                    return (
                      <div 
                        key={idx} 
                        style={{ width: `${alloc.percentage}%` }} 
                        className={`${colors[idx % colors.length]} h-full`}
                        title={`${alloc.category}: ${alloc.percentage}%`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Legend with allocations */}
              <div className="space-y-2.5">
                {deck.investmentAllocation.map((alloc, idx) => {
                  const bgColors = ["bg-indigo-600", "bg-indigo-400", "bg-indigo-500", "bg-white/40"];
                  return (
                    <div key={idx} className="flex gap-3 items-center bg-white/5 p-2 rounded-lg border border-white/5">
                      <div className={`w-3.5 h-3.5 rounded-sm ${bgColors[idx % bgColors.length]} shrink-0`} />
                      <div className="flex-1 flex justify-between items-center text-xs">
                        <span className="text-slate-300 font-medium font-sans pr-1 leading-snug line-clamp-1 uppercase tracking-tight text-[11px]">{alloc.category}</span>
                        <span className="font-mono font-bold text-white text-xs">{alloc.percentage}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-4 pt-4 border-t border-white/5 text-[9px] text-white/30 text-center font-mono uppercase tracking-[0.2em]">
            Operational runway targeted for 12-18 calendar months
          </div>
        </div>
      );

    case 13:
      return (
        <div className="flex flex-col justify-between h-full p-8 bg-[#0A0A0A] border border-white/10 text-white rounded-xl min-h-[380px] relative overflow-hidden">
          {/* Large Decorative Number background */}
          <div className="absolute top-[-40px] left-[-20px] text-[24vw] font-black text-white/5 pointer-events-none italic select-none font-sans uppercase">
            {formattedNum}
          </div>

          <div className="relative z-10">
            <span className="flex items-center gap-1.5 text-[10px] font-bold text-indigo-500 uppercase tracking-[0.3em] mb-6">
              <Users className="w-4 h-4 text-indigo-500" /> Foundational Execution Team • გუნდი
            </span>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {deck.teamMembers.map((member, index) => (
                <div key={index} id={`member-card-${index}`} className="p-4 bg-white/5 border border-white/10 rounded-lg text-center hover:border-indigo-500/30 transition-all font-sans">
                  {/* Styled Initial Avatar representation */}
                  <div className="w-12 h-12 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 font-black flex items-center justify-center mx-auto mb-3 text-sm font-mono tracking-widest">
                    {member.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  
                  <h4 className="text-xs font-black text-white uppercase tracking-wider mb-0.5">
                    {member.name}
                  </h4>
                  <span className="inline-block py-0.5 px-3 bg-indigo-500/15 text-indigo-400 rounded-sm text-[9px] font-mono font-bold uppercase tracking-wider mb-3">
                    {member.role}
                  </span>
                  
                  <p className="text-[10px] text-slate-400 leading-normal line-clamp-3 italic">
                    "{member.bio}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 14:
      return (
        <div className="flex flex-col justify-center items-center h-full text-center p-12 bg-[#0A0A0A] border border-white/10 text-white rounded-xl min-h-[380px] relative overflow-hidden shadow-2xl">
          {/* Large Decorative Number background */}
          <div className="absolute top-[-40px] left-[-20px] text-[24vw] font-black text-white/5 pointer-events-none italic select-none font-sans uppercase">
            {formattedNum}
          </div>

          <div className="z-10 max-w-lg">
            <span className="inline-flex items-center gap-1.5 py-1 px-4 bg-indigo-600 text-white rounded-full text-[10px] font-black uppercase tracking-[0.3em] mb-6">
              <Award className="w-4 h-4 text-white" /> Q&A SESSION OPEN
            </span>
            
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-4 text-white font-sans">
              მადლობა ყურადღებისთვის!
            </h2>
            
            <p className="text-xs md:text-sm text-slate-300 font-medium mb-8 font-sans max-w-sm mx-auto uppercase tracking-wide">
              {deck.closingCta}
            </p>

            <div className="h-[2px] w-20 bg-indigo-500 mx-auto my-6" />

            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center text-[10px] text-white/40 font-mono uppercase tracking-widest">
              <span className="flex items-center gap-1.5 justify-center">
                <Mail className="w-3.5 h-3.5 text-indigo-400" /> contact@{deck.startupName.toLowerCase().replace(/[^a-z0-9]/g, "") || "startup"}.ge
              </span>
              <span className="hidden sm:inline text-white/20">|</span>
              <span className="flex items-center gap-1.5 justify-center">
                <Phone className="w-3.5 h-3.5 text-indigo-400" /> +995 599 123 456
              </span>
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="flex h-full items-center justify-center bg-[#0A0A0A] border border-white/10 text-white rounded-xl min-h-[380px]">
          Demo Screen
        </div>
      );
  }
}
