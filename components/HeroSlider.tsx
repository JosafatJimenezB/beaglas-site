"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import Draggable from "gsap/Draggable";
import Image from "next/image";

gsap.registerPlugin(Draggable);

export default function HeroSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const draggerRef = useRef<HTMLDivElement>(null);
  const leftSideRef = useRef<HTMLDivElement>(null);
  const rightSideRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const dragger = draggerRef.current;
    const leftSide = leftSideRef.current;

    if (!container || !dragger || !leftSide) return;

    // Initial state
    const initialSplit = container.offsetWidth / 2;
    gsap.set(dragger, { x: initialSplit });
    gsap.set(leftSide, { width: initialSplit });

    Draggable.create(dragger, {
      type: "x",
      bounds: container,
      inertia: true,
      onDrag: function () {
        gsap.set(leftSide, { width: this.x });
      },
      onThrowUpdate: function () {
        gsap.set(leftSide, { width: this.x });
      },
    });

    // Cleanup
    return () => {
      // Kill draggable instance if needed, though usually handled by React unmount
    };
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-screen overflow-hidden">
      {/* Right Side (The "Reality" / Behind the Scenes) */}
      <div ref={rightSideRef} className="absolute inset-0 w-full h-full bg-[#1a1a1a]">
        <div className="absolute inset-0 flex items-center justify-center">
             <div className="absolute inset-0 z-0">
                <img 
                  src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2000&auto=format&fit=crop" 
                  alt="Behind the scenes" 
                  className="w-full h-full object-cover opacity-60"
                />
             </div>
             <div className="text-center p-10 max-w-lg z-10 relative">
                <h2 className="text-4xl font-bold mb-4 text-gray-500 font-sans">LA PASIÓN DETRÁS</h2>
                <p className="text-xl text-gray-400 font-mono">"Nota: Tuvimos 30 segundos antes de que el hielo se derritiera. Spoiler: Lo logramos."</p>
             </div>
             <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent pointer-events-none" />
        </div>
      </div>

      {/* Left Side (The "Result" / Polished) */}
      <div ref={leftSideRef} className="absolute top-0 left-0 h-full overflow-hidden bg-black z-10 border-r-2 border-brand">
         <div className="absolute top-0 left-0 w-screen h-full flex items-center justify-center bg-black">
             <div className="absolute inset-0 z-0">
                <img 
                  src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2000&auto=format&fit=crop" 
                  alt="Cinematic Result" 
                  className="w-full h-full object-cover"
                />
             </div>
             <div className="text-center p-10 max-w-lg z-20 relative mix-blend-difference">
                <h1 className="text-6xl md:text-8xl font-bold mb-4 text-white font-sans tracking-tighter">BEAGLAS</h1>
                <p className="text-2xl text-gray-200 font-mono">Resultados de cine. Calidad humana.</p>
             </div>
         </div>
      </div>

      {/* Dragger Handle */}
      <div
        ref={draggerRef}
        className="absolute top-0 left-0 h-full w-1 bg-transparent z-20 cursor-col-resize flex items-center justify-center -ml-6 w-12 interactive"
      >
        <div className="w-12 h-12 bg-brand rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(255,85,0,0.6)]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8L22 12L18 16"/>
                <path d="M6 8L2 12L6 16"/>
            </svg>
        </div>
      </div>

      {/* Overlay Text / UI */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
        <p className="text-sm font-mono uppercase tracking-widest text-white/70 bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm border border-white/10">
          Desliza para ver la verdad ↔
        </p>
      </div>
    </section>
  );
}
