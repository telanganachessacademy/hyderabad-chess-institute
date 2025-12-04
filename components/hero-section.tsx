"use client";

import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Users, 
  Trophy, 
  Sparkles, 
  Video, 
  Play, 
  BellRing, 
  Award,
  ChevronRight
} from "lucide-react";

export function HeroSection() {
  const floatRefs = useRef<(HTMLDivElement | null)[]>([]);

  // 1. Floating Animation Logic (From Code A)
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
          duration: 3500 + i * 800,
          iterations: Infinity,
          easing: "ease-in-out",
          direction: "alternate",
          delay: i * 300,
        }
      );
    });
  }, []);

  // 2. Carousel Logic (From Code B)
  const images = [
    "/hero-1.jpg", // Ensure these exist in your public folder
    "/hero-2.jpg",
    "/hero-3.jpg",
    "/hero-5.jpg",
  ];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-slate-50 text-slate-900 pt-28 pb-16">
      
      {/* Background: Light & Clean Theme (Code A Style) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Subtle Grid */}
        <div 
          className="absolute inset-0 opacity-[0.4]" 
          style={{
            backgroundImage: `linear-gradient(#cbd5e1 1px, transparent 1px), linear-gradient(to right, #cbd5e1 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        />
        
        {/* Ambient Blobs (Colors adapted to Bharat Chess Academy brand) */}
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-300/40 rounded-full blur-[100px] mix-blend-multiply animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-purple-300/40 rounded-full blur-[90px] mix-blend-multiply" />
        <div className="absolute top-[40%] left-[40%] w-[400px] h-[400px] bg-pink-200/30 rounded-full blur-[80px] mix-blend-multiply" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        {/* LEFT: Text Content */}
        <div className="flex flex-col text-center lg:text-left space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          
          {/* Badge */}
          <div className="flex justify-center lg:justify-start">
            <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white border border-blue-200 text-[#2B6CB0] text-sm font-semibold tracking-wide shadow-sm">
              <Sparkles className="w-3.5 h-3.5 fill-[#2B6CB0]" />
              FIDE Rated Coaches
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-4xl font-extrabold tracking-tight leading-[1.15] text-slate-900">
            Rise to the Top with <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2B6CB0] via-[#805AD5] to-[#F56565] drop-shadow-sm">
              Hyderabad Chess Institute
            </span>
          </h1>


          {/* Primary CTAs (Red/Green Buttons from Code B) */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
            <Link href="https://coaching.telanganachessacademy.com/login" target="_blank">
              <Button className="w-full sm:w-auto bg-[#E53E3E] hover:bg-[#C53030] text-white px-8 py-6 text-lg rounded-xl shadow-lg shadow-red-500/20 transition-all hover:scale-105">
                <Users className="w-5 h-5 mr-2" />
                Online Coaching
              </Button>
            </Link>

            <Link href="https://telanganachessacademy.com/tournaments/" target="_blank">
              <Button className="w-full sm:w-auto bg-[#38A169] hover:bg-[#2F855A] text-white px-8 py-6 text-lg rounded-xl shadow-lg shadow-green-500/20 transition-all hover:scale-105">
                <Trophy className="w-5 h-5 mr-2" />
                Events
              </Button>
            </Link>
          </div>

          {/* Quick Meeting Grid (Data from Code B, Style adapted) */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 pt-4">
             {[
               { name: "G-Meet", icon: Video, color: "text-[#2B6CB0] border-[#2B6CB0]", href: "https://meet.google.com/vjj-cfpx-dav?pli=1" },
               { name: "Start Call", icon: Play, color: "text-[#805AD5] border-[#805AD5]", href: "https://meet.jit.si/TelanganaChessAcademy" },
               { name: "Call Naresh", icon: Play, color: "text-[#DD6B20] border-[#DD6B20]", href: "https://meet.google.com/wuk-nfie-mgx" },
               { name: "TCS Meeting", icon: Sparkles, color: "text-[#319795] border-[#319795]", href: "https://meet.google.com/atu-ziid-ojg" },
               { name: "BCA Meeting", icon: BellRing, color: "text-[#D53F8C] border-[#D53F8C]", href: "https://meet.google.com/uux-vyxa-pgq" },
               { name: "Call Rohith", icon: BellRing, color: "text-[#D69E2E] border-[#D69E2E]", href: "https://meet.google.com/mxj-uwyj-vzp" },
             ].map((item) => (
               <Link key={item.name} href={item.href} target="_blank">
                 <div className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg border bg-white/50 hover:bg-white transition-all text-sm font-semibold shadow-sm ${item.color}`}>
                    <item.icon className="w-4 h-4" />
                    {item.name}
                 </div>
               </Link>
             ))}
          </div>

          {/* Social Proof / Stats (Data from Code B) */}
          <div className="pt-6 flex flex-wrap items-center justify-center lg:justify-start gap-4 lg:gap-8 text-slate-600">
            <div className="flex items-center gap-3 bg-white/80 px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
              <div className="p-1.5 bg-blue-100 rounded-full text-[#2B6CB0]">
                 <Users className="w-4 h-4" />
              </div>
              <div className="text-left leading-tight">
                <span className="block font-bold text-slate-900">600+</span>
                <span className="text-xs font-semibold">Students</span>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/80 px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
              <div className="p-1.5 bg-yellow-100 rounded-full text-yellow-700">
                 <Trophy className="w-4 h-4" />
              </div>
              <div className="text-left leading-tight">
                <span className="block font-bold text-slate-900">120+</span>
                <span className="text-xs font-semibold">Tournaments</span>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/80 px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
              <div className="p-1.5 bg-purple-100 rounded-full text-purple-700">
                 <Award className="w-4 h-4" />
              </div>
              <div className="text-left leading-tight">
                <span className="block font-bold text-slate-900">60+</span>
                <span className="text-xs font-semibold">Champions</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Visuals (Carousel with Glass Frame) */}
        <div className="relative w-full max-w-[500px] lg:max-w-full mx-auto perspective-1000">
          
          {/* Glass Frame Container */}
          <div className="relative group rounded-[2.5rem] p-3 bg-white/40 backdrop-blur-2xl border border-white/60 shadow-2xl transition-transform duration-500 hover:scale-[1.01]">
            <div className="rounded-[2rem] overflow-hidden relative aspect-[4/3] bg-slate-200 shadow-inner">
               
               {/* Image Carousel */}
               {images.map((src, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                    index === currentImageIndex ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Image
                    src={src}
                    alt="Bharat Chess Academy"
                    fill
                    className="object-cover"
                    priority={index === 0}
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
                </div>
              ))}

              {/* Carousel Indicators */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === currentImageIndex ? "w-6 bg-white" : "w-1.5 bg-white/50 hover:bg-white/80"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Floating Elements (Services) */}
          
          {/* 1. Strategy Card */}
          <div
            ref={(el) => (floatRefs.current[0] = el)}
            className="absolute -top-6 -right-2 lg:-right-6 bg-white/90 backdrop-blur-xl p-3 lg:p-4 rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.06)] flex flex-col items-center gap-2 w-28 lg:w-32 transition-transform hover:scale-110 cursor-pointer"
          >
            <div className="bg-slate-100 p-2 rounded-full">
              <span className="text-2xl lg:text-3xl">♟️</span>
            </div>
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Strategy</span>
          </div>

          {/* 2. Champions Card */}
          <div
            ref={(el) => (floatRefs.current[1] = el)}
            className="absolute -bottom-6 -left-2 lg:-left-8 bg-white/90 backdrop-blur-xl p-3 lg:p-4 rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.06)] flex flex-col items-center gap-2 w-28 lg:w-36 transition-transform hover:scale-110 cursor-pointer"
          >
            <div className="bg-slate-100 p-2 rounded-full">
              <span className="text-2xl lg:text-3xl">👑</span>
            </div>
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Champions</span>
          </div>

          {/* 3. Star Badge */}
          <div
             ref={(el) => (floatRefs.current[2] = el)}
             className="absolute top-1/2 -right-6 lg:-right-12 bg-gradient-to-br from-[#2B6CB0] to-[#805AD5] p-3 rounded-full shadow-lg shadow-blue-500/40 ring-4 ring-white transition-transform hover:scale-110 hover:rotate-12"
          >
            <Sparkles className="w-6 h-6 text-white fill-white" />
          </div>

        </div>
      </div>
    </section>
  );
}