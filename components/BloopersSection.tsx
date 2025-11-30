"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const BLOOPERS = [
  { 
    type: "video", 
    src: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4", 
    aspect: "aspect-video",
    label: "Lighting Test (Fail)"
  },
  { 
    type: "video", 
    src: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4", 
    aspect: "aspect-[9/16]",
    label: "Action Scene (Cut)"
  },
  { 
    type: "video", 
    src: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4", 
    aspect: "aspect-square",
    label: "B-Roll Chaos"
  },
  { 
    type: "video", 
    src: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4", 
    aspect: "aspect-[4/3]",
    label: "Drone Crash (Casi)"
  },
  { 
    type: "video", 
    src: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4", 
    aspect: "aspect-[9/16]",
    label: "Actor Meltdown"
  },
  { 
    type: "video", 
    src: "https://storage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4", 
    aspect: "aspect-square",
    label: "Car Rig Fail"
  },
];

export default function BloopersSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;

    if (!section || !grid) return;

    const items = grid.querySelectorAll(".blooper-item");

    gsap.fromTo(
      items,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
        },
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="py-20 px-4 md:px-10 bg-bg-black text-text-off-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center md:text-left">
          <h2 className="text-5xl md:text-7xl font-bold font-sans tracking-tighter mb-4">
            BLOOPERS & <span className="text-brand italic">MILAGROS</span>
          </h2>
          <p className="font-mono text-gray-400 max-w-2xl">
            Porque la perfección es aburrida. Aquí celebramos los errores que casi nos cuestan el trabajo (y los milagros que nos salvaron).
          </p>
        </div>

        <div ref={gridRef} className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {BLOOPERS.map((item, index) => (
            <div
              key={index}
              className={`blooper-item break-inside-avoid relative group overflow-hidden border border-white/5 hover:border-brand transition-colors duration-300 ${item.aspect}`}
            >
              <video
                src={item.src}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                <span className="font-mono text-brand text-lg font-bold uppercase tracking-widest">{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
