"use client";

import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import Link from "next/link";

const MENU_ITEMS = [
  { label: "Proyectos", href: "#projects" },
  { label: "El Crew", href: "#team" },
  { label: "Servicios", href: "#services" },
  { label: "Contacto", href: "#contact" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const clapperTopRef = useRef<HTMLDivElement>(null);
  const clapperBottomRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const menu = menuRef.current;
    const clapperTop = clapperTopRef.current;
    const clapperBottom = clapperBottomRef.current;
    const links = linksRef.current;

    if (!menu || !clapperTop || !clapperBottom || !links) return;

    // Create timeline once
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      
      tl.to(menu, { 
        y: 0, 
        duration: 0.5, 
        ease: "power3.inOut" 
      })
      .fromTo(clapperTop, 
        { rotation: -20, transformOrigin: "bottom left" },
        { rotation: 0, duration: 0.3, ease: "back.out(1.7)" }
      , "-=0.2")
      .to(links.children, {
        y: 0,
        opacity: 1,
        stagger: 0.1,
        duration: 0.4,
        ease: "power2.out"
      });

      tlRef.current = tl;
    }, menuRef); // Scope to menuRef

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (tlRef.current) {
      if (isOpen) {
        tlRef.current.play();
      } else {
        tlRef.current.reverse();
      }
    }
  }, [isOpen]);

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-6 right-6 z-[100] mix-blend-difference text-white font-mono uppercase tracking-widest hover:text-brand transition-colors text-sm md:text-base"
      >
        {isOpen ? "Corte" : "Menú"}
      </button>

      <div 
        ref={menuRef}
        className="fixed inset-0 z-[90] bg-bg-black flex items-center justify-center translate-y-[-100%]"
      >
        {/* Clapperboard Visuals */}
        <div className="absolute inset-0 flex flex-col pointer-events-none opacity-10">
           <div ref={clapperTopRef} className="h-1/2 w-full border-b-4 border-white flex items-end pb-4 px-4 md:px-10">
              <div className="w-full h-10 md:h-20 bg-stripes-white transform -skew-x-12"></div>
           </div>
           <div ref={clapperBottomRef} className="h-1/2 w-full border-t-4 border-white pt-4 px-4 md:px-10">
              <div className="w-full h-10 md:h-20 bg-stripes-white transform -skew-x-12"></div>
           </div>
        </div>

        <nav ref={linksRef} className="flex flex-col gap-6 md:gap-8 text-center relative z-10 px-4">
          {MENU_ITEMS.map((item, index) => (
            <Link 
              key={index}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-4xl md:text-7xl font-sans font-bold text-transparent stroke-text hover:text-brand transition-colors duration-300 translate-y-10 opacity-0"
              style={{ WebkitTextStroke: "1px #ECECEC" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
