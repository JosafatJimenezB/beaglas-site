"use client";

import { useRef } from "react";
import gsap from "gsap";

const TEAM_MEMBERS = [
  {
    name: "Alex Rivera",
    role: "Director & Visionary",
    superpower: "Seeing the future (and deadlines)",
    snack: "Spicy Peanuts",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop",
    funImage: "https://images.unsplash.com/photo-1543852786-1cf6624b9987?q=80&w=800&auto=format&fit=crop", // Cat meme placeholder
    audio: "/audio/alex-intro.mp3", // Placeholder
  },
  {
    name: "Sarah Chen",
    role: "Lead Editor",
    superpower: "Frame-perfect cuts",
    snack: "Dark Chocolate",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop",
    funImage: "https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=800&auto=format&fit=crop", // Dog placeholder
    audio: "/audio/sarah-intro.mp3", // Placeholder
  },
  {
    name: "Mike Ross",
    role: "Sound Engineer",
    superpower: "Hearing electricity",
    snack: "Coffee (IV Drip)",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop",
    funImage: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=800&auto=format&fit=crop", // Dog placeholder
    audio: "/audio/mike-intro.mp3", // Placeholder
  },
  {
    name: "Elena Gomez",
    role: "Colorist",
    superpower: "Inventing new colors",
    snack: "Gummy Bears",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop",
    funImage: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?q=80&w=800&auto=format&fit=crop", // Dog placeholder
    audio: "/audio/elena-intro.mp3", // Placeholder
  },
];

export default function TeamGrid() {
  return (
    <section id="team" className="py-20 px-4 md:px-10 bg-bg-black text-text-off-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl md:text-7xl font-bold mb-16 font-sans tracking-tighter">
          EL <span className="text-brand italic">CREW</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEAM_MEMBERS.map((member, index) => (
            <TeamCard key={index} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TeamCard({ member }: { member: any }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleMouseEnter = () => {
    if (cardRef.current) {
      gsap.to(cardRef.current.querySelector(".fun-layer"), {
        opacity: 1,
        duration: 0.4,
        ease: "power2.out",
      });
      gsap.to(cardRef.current.querySelector(".pro-layer"), {
        opacity: 0,
        duration: 0.4,
        ease: "power2.out",
      });
    }
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      gsap.to(cardRef.current.querySelector(".fun-layer"), {
        opacity: 0,
        duration: 0.4,
        ease: "power2.out",
      });
      gsap.to(cardRef.current.querySelector(".pro-layer"), {
        opacity: 1,
        duration: 0.4,
        ease: "power2.out",
      });
    }
  };

  const toggleAudio = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (audioRef.current) {
      if (audioRef.current.paused) {
        audioRef.current.play();
      } else {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    }
  };

  return (
    <div
      ref={cardRef}
      className="group relative w-full aspect-[3/4] cursor-pointer overflow-hidden border border-white/10 hover:border-brand transition-colors duration-300"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Professional Layer (B&W) */}
      <div className="pro-layer absolute inset-0 z-10 bg-bg-black flex flex-col justify-end p-6 transition-opacity duration-300">
        <div className="absolute inset-0 z-[-1]">
             <img src={member.image} alt={member.name} className="w-full h-full object-cover grayscale transition-all duration-500" />
        </div>
        <div className="relative z-10 bg-black/80 p-4 backdrop-blur-sm border-l-2 border-white/20">
          <h3 className="text-2xl font-bold uppercase font-sans">{member.name}</h3>
          <p className="text-sm font-mono text-gray-400">{member.role}</p>
        </div>
      </div>

      {/* Fun Layer (Color) */}
      <div className="fun-layer absolute inset-0 z-20 opacity-0 bg-brand text-white p-6 flex flex-col justify-between pointer-events-none">
        <div className="absolute inset-0 z-[-1]">
             <img src={member.funImage} alt={member.name} className="w-full h-full object-cover" />
             <div className="absolute inset-0 bg-brand/20 mix-blend-multiply"></div>
        </div>
        
        <div className="relative z-10">
          <div className="bg-black/80 p-4 backdrop-blur-sm border-l-2 border-white">
             <p className="font-mono text-xs uppercase tracking-widest mb-2 text-brand">Superpoder</p>
             <p className="text-xl font-bold leading-tight font-sans">{member.superpower}</p>
          </div>
        </div>

        <div className="relative z-10 flex justify-between items-end">
           <div className="bg-black/80 p-2 backdrop-blur-sm">
              <p className="font-mono text-xs uppercase tracking-widest mb-1 text-gray-400">Snack</p>
              <p className="text-sm font-bold">{member.snack}</p>
           </div>
           
           <button 
             onClick={toggleAudio}
             className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center pointer-events-auto hover:scale-110 transition-transform"
           >
             ▶
           </button>
        </div>
      </div>
      
      {/* Audio Element (Hidden) */}
      <audio ref={audioRef} src={member.audio} />
    </div>
  );
}
