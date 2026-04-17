import React from "react";
import { Shield, Cpu, GitBranch } from "lucide-react";

export function FeaturesBento() {
  return (
    <section className="py-24 px-6 bg-transparent relative z-10 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="font-serif italic text-4xl lg:text-5xl text-white mb-4">
            VALTRIX Neden Farklı?
          </h2>
          <p className="font-mono text-white/60 text-sm tracking-widest uppercase">
            Savunmadan ticarete — her kritik sistemde aynı standart: özel, güvenli, operasyonel.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-6 lg:grid-cols-6 gap-4">
          
          {/* KART 1: 50+ */}
          <div className="col-span-full lg:col-span-2 group relative overflow-hidden rounded-2xl dark:bg-white/[0.03] bg-[#0D0D18] border dark:border-white/[0.06] border-white/8 p-8 flex flex-col justify-center items-center text-center">
             <div className="font-serif italic text-7xl text-white mb-2 group-hover:scale-105 transition-transform duration-500">50+</div>
             <div className="font-mono text-xs text-white/60 tracking-widest uppercase relative z-10">Tamamlanan Sistem</div>
             {/* Decorative SVG behind */}
             <div className="absolute inset-x-0 bottom-0 pointer-events-none opacity-20">
               <svg viewBox="0 0 100 100" className="w-full text-violet-500" preserveAspectRatio="none"><path fill="currentColor" opacity="0.3" d="M0,100 C30,30 70,80 100,0 L100,100 Z" /></svg>
             </div>
          </div>

          {/* KART 2: Güvenlik */}
          <div className="col-span-full sm:col-span-3 lg:col-span-2 group relative overflow-hidden rounded-2xl dark:bg-white/[0.03] bg-[#0D0D18] border dark:border-white/[0.06] border-white/8 p-8 flex flex-col items-start">
             <div className="h-12 w-12 rounded-full border border-violet-500/30 bg-violet-500/10 flex items-center justify-center mb-6 relative">
               <Shield className="text-violet-400 w-5 h-5 relative z-10" />
               <div className="absolute inset-0 rounded-full border border-violet-500/50 scale-[1.5] opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500" />
             </div>
             <h3 className="font-sans font-bold text-xl text-white mb-3">Savunma Sınıfı Güvenlik</h3>
             <p className="text-sm dark:text-white/60 text-white/50 leading-relaxed">
               Her sistem uçtan uca AES-256 şifreleme, on-premise kurulum ve KVKK & NATO standartları uyumuyla teslim edilir.
             </p>
          </div>

          {/* KART 3: %99.9 Uptime */}
          <div className="col-span-full sm:col-span-3 lg:col-span-2 group relative overflow-hidden rounded-2xl dark:bg-white/[0.03] bg-[#0D0D18] border dark:border-white/[0.06] border-white/8 p-8 flex flex-col items-start">
             <div className="h-12 w-full flex items-center mb-6 opacity-60">
                <svg viewBox="0 0 200 40" className="w-full h-full text-violet-500" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="2">
                   <path d="M0,20 Q20,5 40,20 T80,20 T120,20 T160,20 T200,20" className="opacity-30" />
                   <path d="M0,20 Q20,35 40,20 T80,20 T120,10 T160,20 T200,20" strokeLinecap="round" />
                </svg>
             </div>
             <h3 className="font-sans font-bold text-xl text-white mb-3">%99.9 Uptime Garantisi</h3>
             <p className="text-sm dark:text-white/60 text-white/50 leading-relaxed">
               Kesintisiz çalışan sistemler. 7/24 izleme, otomatik failover ve anında anomali tespiti.
             </p>
          </div>

          {/* KART 4: Son Teknoloji AI (Geniş) */}
          <div className="col-span-full lg:col-span-3 group relative overflow-hidden rounded-2xl dark:bg-white/[0.03] bg-[#0D0D18] border dark:border-white/[0.06] border-white/8 p-0 flex flex-col sm:flex-row items-stretch">
             <div className="p-8 sm:w-1/2 flex flex-col justify-center border-b sm:border-b-0 sm:border-r border-white/8 relative z-10">
                <div className="h-12 w-12 rounded-full border border-violet-500/30 bg-violet-500/10 flex items-center justify-center mb-6">
                  <Cpu className="text-violet-400 w-5 h-5" />
                </div>
                <h3 className="font-sans font-bold text-xl text-white mb-3">Son Teknoloji AI Altyapısı</h3>
                <p className="text-sm dark:text-white/60 text-white/50 leading-relaxed">
                  GPT-4o, Claude 3, özel LLM modelleri, Computer Vision ve Predictive Analytics. Her proje için en uygun stack.
                </p>
             </div>
             <div className="sm:w-1/2 dark:bg-black/40 bg-black/20 flex flex-col p-4 w-full h-[220px] sm:h-auto font-mono text-xs overflow-hidden relative z-0">
                <div className="flex gap-1.5 mb-4 px-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
                </div>
                <div className="text-white/80 whitespace-pre overflow-x-auto px-2 opacity-80 group-hover:opacity-100 transition-opacity">
                   <span className="text-violet-400">const</span> stack = {'{\n'}
                   {'  '}llm: [<span className="text-orange-300">"GPT-4o"</span>, <span className="text-orange-300">"Claude-3"</span>],{'\n'}
                   {'  '}cv: <span className="text-orange-300">"ComputerVision"</span>,{'\n'}
                   {'  '}deploy: <span className="text-orange-300">"on-premise"</span>,{'\n'}
                   {'  '}security: <span className="text-orange-300">"AES-256"</span>,{'\n'}
                   {'}'}
                </div>
             </div>
          </div>

          {/* KART 5: Sıfırdan Özel Sistem (Geniş) */}
          <div className="col-span-full lg:col-span-3 group relative overflow-hidden rounded-2xl dark:bg-white/[0.03] bg-[#0D0D18] border dark:border-white/[0.06] border-white/8 p-0 flex flex-col sm:flex-row items-stretch">
             <div className="p-8 sm:w-1/2 flex flex-col justify-center border-b sm:border-b-0 sm:border-r border-white/8 relative z-10">
                <div className="h-12 w-12 rounded-full border border-violet-500/30 bg-violet-500/10 flex items-center justify-center mb-6">
                  <GitBranch className="text-violet-400 w-5 h-5" />
                </div>
                <h3 className="font-sans font-bold text-xl text-white mb-3">Sıfırdan. Yalnızca Size Özel.</h3>
                <p className="text-sm dark:text-white/60 text-white/50 leading-relaxed">
                  Hazır yazılım yok. Her sistem o kurumun verisi ve süreçleri için sıfırdan tasarlanır.
                </p>
             </div>
             <div className="sm:w-1/2 p-6 flex flex-col justify-center relative dark:bg-black/20 bg-black/10 z-0">
                <div className="absolute left-[50px] top-12 bottom-12 w-[1px] bg-violet-500/20" />
                <div className="flex flex-col gap-4 relative z-10 w-full ml-4">
                  {[
                    { num: "01", text: "Keşif & Analiz" },
                    { num: "02", text: "Mimari Tasarım" },
                    { num: "03", text: "Geliştirme" },
                    { num: "04", text: "Canlıya Alım" },
                  ].map((step, i) => (
                    <div key={i} className="flex items-center gap-4 group/step cursor-default">
                      <div className="w-5 h-5 rounded-full border-[2px] border-violet-500 bg-black flex items-center justify-center shrink-0 z-10 shadow-[0_0_10px_rgba(139,92,246,0.3)] group-hover/step:scale-125 transition-transform" />
                      <div className="font-mono text-[10px] text-violet-400/80 tracking-widest">{step.num}</div>
                      <div className="font-sans text-sm text-white/80 font-medium group-hover/step:text-violet-300 transition-colors">{step.text}</div>
                    </div>
                  ))}
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}
