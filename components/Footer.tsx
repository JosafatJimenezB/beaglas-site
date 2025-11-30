"use client";

import { useState } from "react";

export default function Footer() {
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <footer id="contact" className="bg-bg-black text-text-off-white border-t border-white/10 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 md:px-10 py-20 text-center">
        
        {/* CTA Section */}
        <div className="mb-20">
          <h2 className="text-4xl md:text-6xl font-bold font-sans mb-6 tracking-tighter">
            ¿TIENES UNA IDEA <span className="text-brand italic">LOCA</span>?
          </h2>
          <p className="font-mono text-gray-400 mb-8 max-w-xl mx-auto">
            Nos encantan. Cuéntanosla.
          </p>
          <button className="group relative px-10 py-5 bg-white text-black font-bold uppercase tracking-wider overflow-hidden hover:bg-brand transition-colors duration-300">
            <span className="relative z-10">¡Acción!</span>
          </button>
        </div>

        {/* Credits Style Footer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 font-mono text-sm text-gray-500 uppercase tracking-widest border-t border-white/10 pt-10">
           <div className="flex flex-col gap-4">
              <span className="text-white font-bold">Dirección</span>
              <a href="#" className="hover:text-brand">Calle Falsa 123<br/>CDMX, México</a>
           </div>
           <div className="flex flex-col gap-4">
              <span className="text-white font-bold">Contacto</span>
              <a href="mailto:hola@beaglas.com" className="hover:text-brand">hola@beaglas.com</a>
              <a href="tel:+525512345678" className="hover:text-brand">+52 55 1234 5678</a>
           </div>
           <div className="flex flex-col gap-4">
              <span className="text-white font-bold">Social</span>
              <a href="#" className="hover:text-brand">Instagram</a>
              <a href="#" className="hover:text-brand">Vimeo</a>
              <a href="#" className="hover:text-brand">LinkedIn</a>
           </div>
        </div>

        {/* Spotify Widget / Playlist */}
        <div className="mt-20 mx-auto max-w-xs bg-white/5 rounded-xl p-4 backdrop-blur-sm border border-white/10 text-left">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400">On Air: Isla de Edición</span>
              <div className="flex space-x-1">
                {[...Array(3)].map((_, i) => (
                  <div 
                    key={i} 
                    className={`w-1 bg-brand rounded-full ${isPlaying ? 'animate-pulse' : ''}`} 
                    style={{ height: '12px', animationDelay: `${i * 0.1}s` }}
                  ></div>
                ))}
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-800 rounded-md overflow-hidden relative group cursor-pointer" onClick={() => setIsPlaying(!isPlaying)}>
                 <img src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=200&auto=format&fit=crop" alt="Album Art" className="w-full h-full object-cover" />
                 <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-lg">{isPlaying ? '⏸' : '▶'}</span>
                 </div>
              </div>
              <div className="overflow-hidden">
                <p className="font-bold text-xs truncate">Midnight City</p>
                <p className="text-[10px] text-gray-400 truncate">M83</p>
              </div>
            </div>
        </div>

        <div className="mt-20 text-[10px] font-mono text-gray-600">
          <p>&copy; {new Date().getFullYear()} Beaglas Films. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
