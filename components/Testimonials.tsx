"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TESTIMONIALS = [
  {
    id: 1,
    name: "Client A",
    message: "Oye, el video quedó INCREÍBLE. Literalmente lloré viéndolo. 😭❤️",
    time: "10:42 AM",
    isAudio: false,
    align: "left",
  },
  {
    id: 2,
    name: "Beaglas",
    message: "Nos alegra que te guste! Fue un placer trabajar en esto. 🙌",
    time: "10:45 AM",
    isAudio: false,
    align: "right",
  },
  {
    id: 3,
    name: "Client B",
    message: "Audio Message (0:15)",
    time: "Yesterday",
    isAudio: true,
    align: "left",
  },
  {
    id: 4,
    name: "Client C",
    message: "No sé cómo lo hicieron, pero capturaron exactamente lo que tenía en la cabeza. Son magos.",
    time: "Tuesday",
    isAudio: false,
    align: "left",
  },
];

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const bubbles = container.querySelectorAll(".chat-bubble");

    gsap.fromTo(
      bubbles,
      { y: 50, opacity: 0, scale: 0.9 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        stagger: 0.2,
        duration: 0.6,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: container,
          start: "top 70%",
        },
      }
    );
  }, []);

  return (
    <section className="py-20 px-4 md:px-10 bg-bg-black text-text-off-white flex justify-center">
      <div ref={containerRef} className="max-w-md w-full space-y-6">
        <h2 className="text-3xl font-bold text-center mb-10 font-sans">LO QUE DICEN <span className="text-accent-neon">ELLOS</span></h2>
        
        {TESTIMONIALS.map((t) => (
          <div
            key={t.id}
            className={`chat-bubble flex w-full ${t.align === "right" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] p-4 rounded-2xl relative ${
                t.align === "right"
                  ? "bg-accent-neon text-bg-black rounded-tr-none"
                  : "bg-white/10 text-white rounded-tl-none"
              }`}
            >
              {t.isAudio ? (
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-black/20 rounded-full flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                  <div className="h-8 flex-1 flex items-center gap-1">
                     {[...Array(15)].map((_, i) => (
                        <div key={i} className="w-1 bg-current rounded-full" style={{ height: `${20 + ((i * 37) % 80)}%` }}></div>
                     ))}
                  </div>
                  <span className="text-xs opacity-70">0:15</span>
                </div>
              ) : (
                <p className="text-sm md:text-base">{t.message}</p>
              )}
              <span className={`text-[10px] absolute bottom-1 ${t.align === "right" ? "left-2 text-black/50" : "right-2 text-white/50"}`}>
                {t.time}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
