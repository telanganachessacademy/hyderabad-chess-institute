"use client";

import { Button } from "@/components/ui/button";
import { useEffect, useRef } from "react";
import { ArrowRight, Video, Sparkles, Trophy, Users, Star } from "lucide-react";

export function HeroSection() {
  const floatRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Floating Animation Logic
  useEffect(() => {
    if (!floatRefs.current) return;
    floatRefs.current.forEach((el, i) => {
      if (!el) return;
      el.animate(
        [
          { transform: "translateY(0px) rotate(0deg)" },
          { transform: "translateY(-12px) rotate(1deg)" },
          { transform: "translateY(0px) rotate(0deg)" },
        ],
        {
          duration: 3500 + i * 800, // Varied duration for organic feel
          iterations: Infinity,
          easing: "ease-in-out",
          direction: "alternate",
          delay: i * 300,
        }
      );
    });
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-slate-50 text-slate-900 selection:bg-violet-200 selection:text-violet-900 pt-20">
      
      {/* 1. Background: Light & Clean Theme */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Subtle Grid */}
        <div 
          className="absolute inset-0 opacity-[0.4]" 
          style={{
            backgroundImage: `linear-gradient(#cbd5e1 1px, transparent 1px), linear-gradient(to right, #cbd5e1 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        />
        
        {/* Ambient Blobs (Pastel colors for Light Mode) */}
        {/* Top Left Blob */}
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-violet-300/40 rounded-full blur-[100px] mix-blend-multiply animate-pulse" />
        {/* Bottom Right Blob */}
        <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-300/40 rounded-full blur-[90px] mix-blend-multiply" />
        {/* Center Accent */}
        <div className="absolute top-[40%] left-[40%] w-[400px] h-[400px] bg-fuchsia-200/30 rounded-full blur-[80px] mix-blend-multiply" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        {/* LEFT: Text Content */}
        <div className="flex flex-col text-center lg:text-left space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          
          {/* Badge */}
          <div className="flex justify-center lg:justify-start">
            <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white border border-violet-200 text-violet-700 text-sm font-semibold tracking-wide shadow-sm hover:shadow-md transition-shadow cursor-default">
              <Sparkles className="w-3.5 h-3.5 fill-violet-700" />
              Empowering Young Minds
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] text-slate-900">
            Welcome to <br />
            {/* Gradient Text: Darker start/end points to be readable on white */}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-fuchsia-600 to-blue-600 drop-shadow-sm">
              Aditya Chess Academy
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
            From <strong className="text-slate-900 underline decoration-violet-400 decoration-2 underline-offset-2">Mastering Chess Strategies</strong> to unlocking your <strong className="text-slate-900">Creative Potential</strong>. 
            Join a community dedicated to skill development, self-growth, and turning talent into success.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
            {/* Primary CTA */}
            <Button
              className="bg-slate-900 hover:bg-violet-700 text-white px-8 py-7 text-lg rounded-2xl shadow-[0_10px_20px_-5px_rgba(76,29,149,0.3)] transition-all hover:scale-105 hover:shadow-violet-600/30"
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
              className="bg-white border-2 border-slate-200 text-slate-700 hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700 px-8 py-7 text-lg rounded-2xl transition-all shadow-sm"
              asChild
            >
              <a href="https://us05web.zoom.us/j/9864646481?pwd=VMOMd9YgVPufDJVxMa5mE01HudfUKJ.1s" target="_blank">
                <Video className="mr-2 w-5 h-5" />
                Live Demo
              </a>
            </Button>
          </div>

          {/* Social Proof / Stats */}
          <div className="pt-6 flex items-center justify-center lg:justify-start gap-8 text-slate-500 text-sm font-semibold">
            <div className="flex items-center gap-2 bg-white/60 px-3 py-1.5 rounded-lg border border-slate-200/50 shadow-sm backdrop-blur-sm">
              <Users className="w-5 h-5 text-blue-600" />
              <span>500+ Students</span>
            </div>
            <div className="flex items-center gap-2 bg-white/60 px-3 py-1.5 rounded-lg border border-slate-200/50 shadow-sm backdrop-blur-sm">
              <Trophy className="w-5 h-5 text-amber-500" />
              <span>Global Tournaments</span>
            </div>
          </div>
        </div>

        {/* RIGHT: Visuals */}
        <div className="relative w-full max-w-[500px] lg:max-w-full mx-auto perspective-1000">
          
          {/* Video Container - Light Glass Effect */}
          <div className="relative group rounded-[2rem] p-3 bg-white/40 backdrop-blur-2xl border border-white/60 shadow-2xl transition-transform duration-500 hover:scale-[1.01]">
            <div className="rounded-[1.5rem] overflow-hidden relative aspect-video bg-slate-200 shadow-inner">
               {/* Replace src with your actual video */}
              <video
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                autoPlay
                muted
                loop
                playsInline
                src="/hero-vid.mp4" 
              />
              {/* Subtle Gradient Overlay for Depth */}
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/10 to-transparent pointer-events-none" />
            </div>

            {/* Decorative dots behind */}
            <div className="absolute -z-10 -bottom-6 -right-6 w-24 h-24 bg-pattern-dots opacity-20" />
          </div>

          {/* Floating Elements (Services) */}
          
          {/* 1. Chess Piece Card */}
          <div
            ref={(el) => (floatRefs.current[0] = el)}
            className="absolute -top-8 -right-4 lg:-right-8 bg-white/90 backdrop-blur-xl p-4 rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.06)] flex flex-col items-center gap-2 w-32 transition-transform hover:scale-110 cursor-pointer group"
          >
            <div className="bg-slate-100 p-2 rounded-full group-hover:bg-slate-200 transition-colors">
              <span className="text-3xl">♟️</span>
            </div>
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Strategy</span>
          </div>

          {/* 2. Palette Card */}
          <div
            ref={(el) => (floatRefs.current[1] = el)}
            className="absolute -bottom-6 -left-2 lg:-left-10 bg-white/90 backdrop-blur-xl p-4 rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.06)] flex flex-col items-center gap-2 w-36 transition-transform hover:scale-110 cursor-pointer group"
          >
            <div className="bg-slate-100 p-2 rounded-full group-hover:bg-slate-200 transition-colors">
              <span className="text-3xl">🎨</span>
            </div>
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Creativity</span>
          </div>

          {/* 3. Rocket/Trophy Badge */}
          <div
             ref={(el) => (floatRefs.current[2] = el)}
             className="absolute top-1/2 -right-8 lg:-right-14 bg-gradient-to-br from-violet-600 to-fuchsia-600 p-3.5 rounded-full shadow-lg shadow-violet-500/40 ring-4 ring-white transition-transform hover:scale-110 hover:rotate-12 cursor-pointer"
          >
            <Star className="w-6 h-6 text-white fill-white" />
          </div>

        </div>
      </div>
    </section>
  );
}