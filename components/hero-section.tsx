"use client";

import { Button } from "@/components/ui/button";
import { useEffect, useRef } from "react";
import { ArrowRight, Video, Sparkles, Trophy, Users } from "lucide-react";

export function HeroSection() {
  const floatRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!floatRefs.current) return;
    floatRefs.current.forEach((el, i) => {
      if (!el) return;
      el.animate(
        [
          { transform: "translateY(0px) rotate(0deg)" },
          { transform: "translateY(-15px) rotate(2deg)" },
          { transform: "translateY(0px) rotate(0deg)" },
        ],
        {
          duration: 4000 + i * 900,
          iterations: Infinity,
          easing: "ease-in-out",
          direction: "alternate",
          delay: i * 200,
        }
      );
    });
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-slate-950 text-white selection:bg-violet-500/30 pt-20">
      {/* 1. Background: Deep Universe Theme */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Subtle Grid */}
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{
            backgroundImage: `linear-gradient(#a78bfa 1px, transparent 1px), linear-gradient(to right, #a78bfa 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        />
        {/* Ambient Glows */}
        <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-violet-900/20 rounded-full blur-[120px] mix-blend-screen animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-cyan-900/20 rounded-full blur-[100px] mix-blend-screen" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        {/* LEFT: Text Content */}
        <div className="flex flex-col text-center lg:text-left space-y-8">
          
          {/* Badge */}
          <div className="flex justify-center lg:justify-start">
            <span className="inline-flex items-center gap-2 py-1 px-4 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm font-medium tracking-wide">
              <Sparkles className="w-3 h-3" />
              Empowering Young Minds
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-5xl font-bold tracking-tight leading-tight">
            Welcome to <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-white">
              Pravin Universe
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
            From <strong>Mastering Chess Strategies</strong> to unlocking your <strong>Creative Potential</strong>. 
            Join a community dedicated to skill development, self-growth, and turning talent into success.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
            {/* Primary CTA */}
            <Button
              className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white px-8 py-6 text-lg rounded-xl shadow-[0_0_25px_rgba(124,58,237,0.4)] transition-all hover:scale-105 border border-white/10"
              asChild
            >
              <a href="https://coaching.telanganachessacademy.com/app" target="_blank">
                Join Classes
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
            
            {/* Secondary CTA */}
            <Button
              variant="outline"
              className="border-slate-700 bg-slate-900/40 hover:bg-slate-800 text-slate-200 hover:text-white px-8 py-6 text-lg rounded-xl backdrop-blur-sm transition-all"
              asChild
            >
              <a href="https://us05web.zoom.us/j/9864646481?pwd=VMOMd9YgVPufDJVxMa5mE01HudfUKJ.1s" target="_blank">
                <Video className="mr-2 w-5 h-5" />
                Live Demo
              </a>
            </Button>
          </div>

          {/* Social Proof / Stats */}
          <div className="pt-8 flex items-center justify-center lg:justify-start gap-8 text-slate-400 text-sm font-medium">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-cyan-400" />
              <span>500+ Students</span>
            </div>
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-400" />
              <span>Global Tournaments</span>
            </div>
          </div>
        </div>

        {/* RIGHT: Visuals */}
        <div className="relative w-full max-w-[500px] lg:max-w-full mx-auto">
          
          {/* Video Container with Glass Effect */}
          <div className="relative group rounded-3xl p-1 bg-gradient-to-b from-slate-700/50 to-slate-900/50 backdrop-blur-2xl border border-white/10 shadow-2xl">
            <div className="rounded-2xl overflow-hidden relative aspect-video bg-black">
               {/* Replace src with your actual video */}
              <video
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                autoPlay
                muted
                loop
                playsInline
                src="/hero-vid.mp4" 
              />
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent pointer-events-none" />
            </div>
          </div>

          {/* Floating Elements (Services) */}
          
          {/* 1. Chess Piece (Represents the Academy) */}
          <div
            ref={(el) => (floatRefs.current[0] = el)}
            className="absolute -top-12 -right-6 lg:-right-12 bg-slate-900/80 backdrop-blur-md p-4 rounded-2xl border border-slate-700 shadow-xl flex flex-col items-center gap-2 w-32"
          >
            <span className="text-4xl">♟️</span>
            <span className="text-xs font-bold text-slate-200">Strategy</span>
          </div>

          {/* 2. Palette (Represents Creative Workshop) */}
          <div
            ref={(el) => (floatRefs.current[1] = el)}
            className="absolute -bottom-8 -left-4 lg:-left-12 bg-slate-900/80 backdrop-blur-md p-4 rounded-2xl border border-slate-700 shadow-xl flex flex-col items-center gap-2 w-36"
          >
            <span className="text-4xl">🎨</span>
            <span className="text-xs font-bold text-slate-200">Creativity</span>
          </div>

          {/* 3. Rocket (Represents Self Development) */}
          <div
             ref={(el) => (floatRefs.current[2] = el)}
             className="absolute top-1/2 -right-8 lg:-right-16 bg-gradient-to-br from-violet-600 to-fuchsia-600 p-3 rounded-full shadow-lg shadow-violet-900/50"
          >
            <Trophy className="w-6 h-6 text-white" />
          </div>

        </div>
      </div>
    </section>
  );
}