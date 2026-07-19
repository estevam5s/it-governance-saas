"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import { Shield, Lock, Server, Activity, TrendingUp, AlertTriangle } from "lucide-react";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const gradientRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // 1. Grid lines draw in
    anime({
      targets: section.querySelectorAll(".grid-line"),
      strokeDashoffset: [1000, 0],
      opacity: [0, 0.15],
      duration: 1800,
      delay: anime.stagger(150, { start: 200 }),
      easing: "easeOutCubic",
    });

    // 2. Detail dots fade in
    anime({
      targets: section.querySelectorAll(".detail-dot"),
      opacity: [0, 0.3],
      scale: [0, 1],
      duration: 600,
      delay: anime.stagger(80, { start: 1200 }),
      easing: "easeOutCubic",
    });

    // 3. Corner elements fade in
    anime({
      targets: section.querySelectorAll(".corner-element"),
      opacity: [0, 1],
      scale: [0.6, 1],
      duration: 700,
      delay: anime.stagger(100, { start: 1400 }),
      easing: "easeOutCubic",
    });

    // 4. Words staggered appear (blur + scale + translateY)
    anime({
      targets: section.querySelectorAll(".hero-word"),
      opacity: [0, 1],
      translateY: [30, 0],
      scale: [0.8, 1],
      filter: ["blur(10px)", "blur(0px)"],
      duration: 900,
      delay: anime.stagger(60, { start: 1600 }),
      easing: "easeOutCubic",
    });

    // 5. CTAs fade up
    anime({
      targets: section.querySelectorAll(".hero-cta"),
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 800,
      delay: anime.stagger(120, { start: 4200 }),
      easing: "easeOutCubic",
    });

    // 6. Mockup scale-in
    anime({
      targets: section.querySelector(".hero-mockup"),
      opacity: [0, 1],
      translateY: [40, 0],
      scale: [0.96, 1],
      duration: 1100,
      delay: 4500,
      easing: "easeOutCubic",
    });

    // 7. Floating indicator cards
    anime({
      targets: section.querySelectorAll(".hero-float-card"),
      opacity: [0, 1],
      translateX: (_el: Element, i: number) => (i % 2 === 0 ? [-30, 0] : [30, 0]),
      duration: 700,
      delay: anime.stagger(150, { start: 5400 }),
      easing: "easeOutCubic",
    });

    // 8. Bottom tagline dots
    anime({
      targets: section.querySelectorAll(".hero-dot"),
      opacity: [0, 0.5],
      scale: [0, 1],
      duration: 500,
      delay: anime.stagger(100, { start: 5800 }),
      easing: "easeOutCubic",
    });

    // 9. Bar chart bars grow
    anime({
      targets: section.querySelectorAll(".hero-bar"),
      height: (_el: HTMLElement, i: number) => {
        const heights = [40, 65, 50, 80, 60, 90, 75, 95, 70, 85, 60, 88];
        return `${heights[i]}%`;
      },
      duration: 1000,
      delay: anime.stagger(60, { start: 5200 }),
      easing: "easeOutCubic",
    });

    // 10. Floating elements drift loop
    anime({
      targets: section.querySelectorAll(".floating-element"),
      translateY: [0, -16, 0],
      translateX: [0, 5, 0],
      opacity: [0.2, 0.6, 0.2],
      duration: 6000,
      delay: anime.stagger(200, { start: 6000 }),
      easing: "easeInOutSine",
      loop: true,
    });

    // Mouse-following gradient
    const gradient = gradientRef.current;
    const onMouseMove = (e: MouseEvent) => {
      if (gradient) {
        gradient.style.left = e.clientX - 192 + "px";
        gradient.style.top = e.clientY - 192 + "px";
        gradient.style.opacity = "1";
      }
    };
    const onMouseLeave = () => {
      if (gradient) gradient.style.opacity = "0";
    };
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);

    // Word hover glow
    const words = section.querySelectorAll<HTMLElement>(".hero-word");
    const onWordEnter = (e: Event) => {
      (e.currentTarget as HTMLElement).style.textShadow = "0 0 24px rgba(255,192,0,0.45)";
    };
    const onWordLeave = (e: Event) => {
      (e.currentTarget as HTMLElement).style.textShadow = "none";
    };
    words.forEach((w) => {
      w.addEventListener("mouseenter", onWordEnter);
      w.addEventListener("mouseleave", onWordLeave);
    });

    // Click ripple
    const onClick = (e: MouseEvent) => {
      const ripple = document.createElement("div");
      ripple.style.position = "fixed";
      ripple.style.left = e.clientX + "px";
      ripple.style.top = e.clientY + "px";
      ripple.style.width = "4px";
      ripple.style.height = "4px";
      ripple.style.background = "rgba(255,192,0,0.6)";
      ripple.style.borderRadius = "50%";
      ripple.style.transform = "translate(-50%, -50%)";
      ripple.style.pointerEvents = "none";
      ripple.style.animation = "pulse-glow 1s ease-out forwards";
      ripple.style.zIndex = "9999";
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 1000);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      words.forEach((w) => {
        w.removeEventListener("mouseenter", onWordEnter);
        w.removeEventListener("mouseleave", onWordLeave);
      });
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-between items-center overflow-hidden bg-black px-6 md:px-12 py-16 md:py-24 pt-28"
    >
      {/* Grid background */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(255,192,0,0.06)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        <line x1="0" y1="20%" x2="100%" y2="20%" className="grid-line" style={{ strokeDasharray: 1000, strokeDashoffset: 1000, opacity: 0 }} />
        <line x1="0" y1="80%" x2="100%" y2="80%" className="grid-line" style={{ strokeDasharray: 1000, strokeDashoffset: 1000, opacity: 0 }} />
        <line x1="20%" y1="0" x2="20%" y2="100%" className="grid-line" style={{ strokeDasharray: 1000, strokeDashoffset: 1000, opacity: 0 }} />
        <line x1="80%" y1="0" x2="80%" y2="100%" className="grid-line" style={{ strokeDasharray: 1000, strokeDashoffset: 1000, opacity: 0 }} />
        <circle cx="20%" cy="20%" r="2" className="detail-dot" style={{ opacity: 0 }} />
        <circle cx="80%" cy="20%" r="2" className="detail-dot" style={{ opacity: 0 }} />
        <circle cx="20%" cy="80%" r="2" className="detail-dot" style={{ opacity: 0 }} />
        <circle cx="80%" cy="80%" r="2" className="detail-dot" style={{ opacity: 0 }} />
        <circle cx="50%" cy="50%" r="1.5" className="detail-dot" style={{ opacity: 0 }} />
      </svg>

      {/* Corner elements */}
      <div className="corner-element absolute" style={{ top: "80px", left: "32px", opacity: 0 }}>
        <div className="absolute top-0 left-0 w-2 h-2 opacity-30 bg-[#FFC000]" />
      </div>
      <div className="corner-element absolute" style={{ top: "80px", right: "32px", opacity: 0 }}>
        <div className="absolute top-0 right-0 w-2 h-2 opacity-30 bg-[#FFC000]" />
      </div>
      <div className="corner-element absolute" style={{ bottom: "32px", left: "32px", opacity: 0 }}>
        <div className="absolute bottom-0 left-0 w-2 h-2 opacity-30 bg-[#FFC000]" />
      </div>
      <div className="corner-element absolute" style={{ bottom: "32px", right: "32px", opacity: 0 }}>
        <div className="absolute bottom-0 right-0 w-2 h-2 opacity-30 bg-[#FFC000]" />
      </div>

      {/* Floating elements */}
      <div className="floating-element" style={{ top: "25%", left: "15%", position: "absolute", width: "6px", height: "6px", borderRadius: "50%", background: "rgba(255,192,0,0.4)" }} />
      <div className="floating-element" style={{ top: "60%", left: "85%", position: "absolute", width: "6px", height: "6px", borderRadius: "50%", background: "rgba(255,192,0,0.4)" }} />
      <div className="floating-element" style={{ top: "40%", left: "10%", position: "absolute", width: "6px", height: "6px", borderRadius: "50%", background: "rgba(255,192,0,0.4)" }} />
      <div className="floating-element" style={{ top: "75%", left: "90%", position: "absolute", width: "6px", height: "6px", borderRadius: "50%", background: "rgba(255,192,0,0.4)" }} />

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(circle at 50% 45%, rgba(255,192,0,0.08) 0%, transparent 55%)" }}
        aria-hidden="true"
      />

      {/* Main content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col justify-between items-center flex-1 gap-12">
        {/* Top tagline */}
        <div className="text-center">
          <h2 className="text-xs md:text-sm font-mono font-light uppercase tracking-[0.25em] text-[#FFC000]">
            <span className="hero-word inline-block opacity-0">Governança</span>
            <span className="hero-word inline-block opacity-0">de</span>
            <span className="hero-word inline-block opacity-0"><b>TI</b></span>
            <span className="hero-word inline-block opacity-0">—</span>
            <span className="hero-word inline-block opacity-0">Estrutura</span>
            <span className="hero-word inline-block opacity-0">que</span>
            <span className="hero-word inline-block opacity-0">protege</span>
            <span className="hero-word inline-block opacity-0">e escala.</span>
          </h2>
          <div className="mt-4 w-16 h-px mx-auto opacity-40" style={{ background: "linear-gradient(to right, transparent, #FFC000, transparent)" }} />
        </div>

        {/* Center: main headline + mockup */}
        <div className="flex flex-col items-center gap-10 w-full">
          <div className="text-center max-w-5xl">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extralight leading-[0.95] tracking-tight text-white">
              <div className="mb-4 md:mb-6">
                <span className="hero-word inline-block opacity-0 mr-3">Centralize</span>
                <span className="hero-word inline-block opacity-0 mr-3">atos,</span>
                <span className="hero-word inline-block opacity-0 mr-3">riscos</span>
                <span className="hero-word inline-block opacity-0 mr-3">e</span>
                <span className="hero-word inline-block opacity-0 mr-3">compliance</span>
                <span className="hero-word inline-block opacity-0 mr-3">em</span>
                <span className="hero-word inline-block opacity-0 mr-3">um</span>
                <span className="hero-word inline-block opacity-0 mr-3">único</span>
                <span className="hero-word inline-block opacity-0">lugar.</span>
              </div>
              <div className="text-2xl md:text-3xl lg:text-4xl font-thin text-[#FFC000] italic">
                <span className="hero-word inline-block opacity-0 mr-3">Ativos,</span>
                <span className="hero-word inline-block opacity-0 mr-3">políticas,</span>
                <span className="hero-word inline-block opacity-0 mr-3">auditorias</span>
                <span className="hero-word inline-block opacity-0 mr-3">—</span>
                <span className="hero-word inline-block opacity-0 mr-3">tudo</span>
                <span className="hero-word inline-block opacity-0 mr-3">sob</span>
                <span className="hero-word inline-block opacity-0">controle.</span>
              </div>
            </h1>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#cta" className="hero-cta btn-gold w-full sm:w-auto justify-center opacity-0">Começar grátis</a>
            <a href="#funcionalidades" className="hero-cta btn-ghost w-full sm:w-auto justify-center opacity-0">Ver funcionalidades</a>
          </div>

          {/* Mockup */}
          <div className="hero-mockup relative w-full max-w-4xl opacity-0">
            <div className="relative border border-white/10 bg-[#0a0a0a] shadow-[0_40px_120px_rgba(0,0,0,0.8)] overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-[#111]">
                <div className="w-2.5 h-2.5 rounded-full bg-[#333]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#333]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#333]" />
                <div className="ml-3 flex items-center gap-2 text-[10px] text-[#555]">
                  <Lock size={10} className="text-[#FFC000]/60" />
                  govti.com.br/dashboard
                </div>
              </div>

              <div className="grid grid-cols-12 min-h-[320px]">
                <div className="col-span-2 border-r border-white/5 p-4 hidden md:block">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-5 h-5 bg-[#FFC000]" />
                    <div className="h-2 w-12 bg-white/20" />
                  </div>
                  <div className="space-y-3">
                    {["Dashboard", "Ativos", "Riscos", "Compliance", "Auditorias"].map((item, i) => (
                      <div key={item} className={`flex items-center gap-2 text-[10px] ${i === 0 ? "text-[#FFC000]" : "text-[#555]"}`}>
                        <div className={`w-1 h-1 rounded-full ${i === 0 ? "bg-[#FFC000]" : "bg-[#333]"}`} />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="col-span-12 md:col-span-10 p-5">
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <div className="h-3 w-32 bg-white/15 mb-1.5" />
                      <div className="h-2 w-20 bg-white/5" />
                    </div>
                    <div className="h-7 w-24 bg-[#FFC000]/20 border border-[#FFC000]/30" />
                  </div>
                  <div className="grid grid-cols-4 gap-3 mb-5">
                    {[
                      { label: "Ativos", value: "1.248" },
                      { label: "Compliance", value: "94%" },
                      { label: "Riscos", value: "12" },
                      { label: "Auditorias", value: "7" },
                    ].map((kpi) => (
                      <div key={kpi.label} className="border border-white/5 p-3 bg-[#0f0f0f]">
                        <div className="text-[9px] text-[#555] uppercase tracking-wider mb-1">{kpi.label}</div>
                        <div className="text-lg font-light text-white">{kpi.value}</div>
                      </div>
                    ))}
                  </div>
                  <div className="border border-white/5 p-4 bg-[#0f0f0f]">
                    <div className="flex items-center justify-between mb-4">
                      <div className="h-2 w-24 bg-white/15" />
                      <div className="flex gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-[#FFC000]" />
                        <div className="h-1.5 w-1.5 rounded-full bg-[#444]" />
                      </div>
                    </div>
                    <div className="flex items-end justify-between gap-2 h-28">
                      {[40, 65, 50, 80, 60, 90, 75, 95, 70, 85, 60, 88].map((h, i) => (
                        <div
                          key={i}
                          className={`hero-bar flex-1 ${i === 7 || i === 11 ? "bg-[#FFC000]" : "bg-[#FFC000]/25"}`}
                          style={{ height: "0%" }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating indicator cards */}
            <div className="hero-float-card absolute -left-4 top-1/4 hidden lg:block opacity-0">
              <div className="bg-[#111] border border-[#FFC000]/20 p-3 shadow-xl">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#FFC000]/10 flex items-center justify-center">
                    <Shield size={14} className="text-[#FFC000]" />
                  </div>
                  <div>
                    <div className="text-[9px] text-[#555] uppercase tracking-wider">Compliance</div>
                    <div className="text-sm text-white font-light">94%</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="hero-float-card absolute -right-4 top-1/3 hidden lg:block opacity-0">
              <div className="bg-[#111] border border-white/10 p-3 shadow-xl">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-white/5 flex items-center justify-center">
                    <Activity size={14} className="text-white" />
                  </div>
                  <div>
                    <div className="text-[9px] text-[#555] uppercase tracking-wider">Ativos</div>
                    <div className="text-sm text-white font-light">1.248</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="hero-float-card absolute -right-8 bottom-1/4 hidden lg:block opacity-0">
              <div className="bg-[#111] border border-white/10 p-3 shadow-xl">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-white/5 flex items-center justify-center">
                    <TrendingUp size={14} className="text-white" />
                  </div>
                  <div>
                    <div className="text-[9px] text-[#555] uppercase tracking-wider">Uptime</div>
                    <div className="text-sm text-white font-light">99.9%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom tagline */}
        <div className="text-center">
          <div className="mb-4 w-16 h-px mx-auto opacity-40" style={{ background: "linear-gradient(to right, transparent, #FFC000, transparent)" }} />
          <h2 className="text-xs md:text-sm font-mono font-light uppercase tracking-[0.25em] text-[#FFC000]">
            <span className="hero-word inline-block opacity-0">Criptografia</span>
            <span className="hero-word inline-block opacity-0">AES-256</span>
            <span className="hero-word inline-block opacity-0">·</span>
            <span className="hero-word inline-block opacity-0">LGPD</span>
            <span className="hero-word inline-block opacity-0">compliant</span>
            <span className="hero-word inline-block opacity-0">·</span>
            <span className="hero-word inline-block opacity-0">99.9%</span>
            <span className="hero-word inline-block opacity-0">uptime</span>
          </h2>
          <div className="mt-6 flex justify-center space-x-4">
            <div className="hero-dot w-1 h-1 rounded-full bg-[#FFC000]" style={{ opacity: 0 }} />
            <div className="hero-dot w-1 h-1 rounded-full bg-[#FFC000]" style={{ opacity: 0 }} />
            <div className="hero-dot w-1 h-1 rounded-full bg-[#FFC000]" style={{ opacity: 0 }} />
          </div>

          {/* Trust row */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[#555] text-xs">
            <div className="flex items-center gap-2"><Lock size={12} className="text-[#FFC000]" /><span>AES-256</span></div>
            <div className="flex items-center gap-2"><Shield size={12} className="text-[#FFC000]" /><span>LGPD</span></div>
            <div className="flex items-center gap-2"><Server size={12} className="text-[#FFC000]" /><span>99.9% uptime</span></div>
            <div className="flex items-center gap-2"><AlertTriangle size={12} className="text-[#FFC000]" /><span>Auditoria contínua</span></div>
          </div>
        </div>
      </div>

      {/* Mouse gradient */}
      <div ref={gradientRef} className="mouse-gradient" aria-hidden="true" />
    </section>
  );
}
