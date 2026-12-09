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
  ChevronRight,
  Crown
} from "lucide-react";

export function HeroSection() {
  const floatRefs = useRef<(HTMLDivElement | null)[]>([]);

  // 1. Floating Animation Logic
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

  // 2. Carousel Logic
  const images = [
    "/hero-1.jpg",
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

  const meetingLinks = [
    { name: "TCA MEETING", icon: Video, bg: "from-blue-500 to-indigo-600", href: "https://meet.google.com/isn-hyzm-bdk" },
    { name: "START CALL", icon: Play, bg: "from-cyan-400 to-blue-500", href: "https://meet.jit.si/TelanganaChessAcademy" },
    { name: "G-MEET", icon: Play, bg: "from-purple-500 to-fuchsia-600", href: "https://meet.google.com/nhx-mfzc-fsi" },
    { name: "BCA MEETING", icon: Sparkles, bg: "from-emerald-500 to-teal-600", href: "https://meet.google.com/mwk-zhcq-fts" },
    { name: "HCI MEETING", icon: BellRing, bg: "from-rose-500 to-pink-600", href: "https://meet.google.com/azx-brjh-ccv" },
    { name: "COACH NARESH", icon: BellRing, bg: "from-orange-500 to-red-600", href: "https://meet.google.com/aoq-xcnz-mwx" },
  ];

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-slate-50 text-slate-900 pt-32 pb-16">
      
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 opacity-[0.4]" style={{ backgroundImage: `linear-gradient(#cbd5e1 1px, transparent 1px), linear-gradient(to right, #cbd5e1 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-300/40 rounded-full blur-[100px] mix-blend-multiply animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-purple-300/40 rounded-full blur-[90px] mix-blend-multiply" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        {/* LEFT: Text Content */}
        <div className="flex flex-col text-center lg:text-left space-y-10">
          
          {/* Badge */}
          <div className="flex justify-center lg:justify-start">
            <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white border-2 border-emerald-100 text-emerald-600 text-sm font-bold tracking-wide shadow-md animate-bounce-slow">
              <Crown className="w-4 h-4 fill-emerald-600" />
              Whatsapp +91 98 64 64 64 81
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-xl sm:text-xl lg:text-xl font-black tracking-tight leading-none text-slate-900">
            HYDERABAD CHESS {" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 animate-gradient">
              INSTITUTE
            </span>
          </h1>

          {/* Primary Action Buttons (Glowing Style) */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white font-bold h-16 px-8 rounded-2xl shadow-xl transition-all duration-300 text-sm group bg-white/50"
            >
              <Link href="https://www.telanganachessacademy.com/events" target="_blank">
                <Trophy className="w-6 h-6 mr-2" />
                EVENTS & TOURNAMENTS
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:opacity-90 text-white font-bold h-16 px-8 rounded-2xl shadow-2xl transition-all duration-300 text-lg group animate-pulse-glow"
            >
              <Link href="https://tcsonline.telanganachessschool.com" target="_blank">
                <Users className="w-6 h-6 mr-2" />
                ONLINE COACHING
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>

          {/* Quick Meeting Grid (Gradient Tile Style) */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
             {meetingLinks.map((item) => (
               <Link key={item.name} href={item.href} target="_blank" className="group">
                 <div className={`relative overflow-hidden bg-gradient-to-br ${item.bg} flex items-center justify-center gap-2 px-3 py-4 rounded-xl transition-all active:scale-95 text-white shadow-lg hover:shadow-2xl`}>
                    <div className="absolute inset-0 bg-white/10 group-hover:bg-transparent transition-colors" />
                    <item.icon className="w-4 h-4 relative z-10" />
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest relative z-10">{item.name}</span>
                 </div>
               </Link>
             ))}
          </div>

          {/* Social Proof / Stats */}
          <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
            {[
              { label: "Students", value: "600+", icon: Users, bg: "bg-blue-100", text: "text-blue-600" },
              { label: "Events", value: "120+", icon: Trophy, bg: "bg-yellow-100", text: "text-yellow-700" },
              { label: "Champions", value: "60+", icon: Award, bg: "bg-purple-100", text: "text-purple-700" },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-3 bg-white/80 px-4 py-3 rounded-2xl border border-slate-200 shadow-sm">
                <div className={`p-2 ${stat.bg} rounded-full ${stat.text}`}>
                   <stat.icon className="w-4 h-4" />
                </div>
                <div className="text-left leading-tight">
                  <span className="block font-black text-slate-900">{stat.value}</span>
                  <span className="text-[10px] uppercase font-bold text-slate-500">{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Visuals (Carousel) */}
        <div className="relative w-full max-w-[500px] lg:max-w-full mx-auto perspective-1000">
          <div className="relative rounded-[2.5rem] p-3 bg-white/40 backdrop-blur-2xl border border-white/60 shadow-2xl">
            <div className="rounded-[2rem] overflow-hidden relative aspect-[4/3] bg-slate-200 shadow-inner">
               {images.map((src, index) => (
                <div key={index} className={`absolute inset-0 transition-opacity duration-1000 ${index === currentImageIndex ? "opacity-100" : "opacity-0"}`}>
                  <Image src={src} alt="Academy Highlight" fill className="object-cover" priority={index === 0} />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
                </div>
              ))}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {images.map((_, idx) => (
                  <div key={idx} className={`h-1.5 rounded-full transition-all ${idx === currentImageIndex ? "w-8 bg-white" : "w-1.5 bg-white/50"}`} />
                ))}
              </div>
            </div>
          </div>

          {/* Floating Cards */}
          <div ref={(el) => (floatRefs.current[0] = el)} className="absolute -top-6 -right-6 bg-white/90 backdrop-blur-xl p-4 rounded-2xl border border-slate-100 shadow-xl flex flex-col items-center gap-1 w-28">
            <span className="text-2xl">♟️</span>
            <span className="text-[10px] font-black text-slate-700 uppercase">Strategy</span>
          </div>

          <div ref={(el) => (floatRefs.current[1] = el)} className="absolute -bottom-6 -left-8 bg-white/90 backdrop-blur-xl p-4 rounded-2xl border border-slate-100 shadow-xl flex flex-col items-center gap-1 w-32">
            <span className="text-2xl">👑</span>
            <span className="text-[10px] font-black text-slate-700 uppercase">Champions</span>
          </div>

          <div ref={(el) => (floatRefs.current[2] = el)} className="absolute top-1/2 -right-12 bg-gradient-to-br from-blue-600 to-purple-600 p-4 rounded-full shadow-lg ring-4 ring-white">
            <Sparkles className="w-6 h-6 text-white fill-white" />
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 4s ease infinite;
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 10px 30px -5px rgba(139, 92, 246, 0.4); }
          50% { box-shadow: 0 15px 45px -5px rgba(139, 92, 246, 0.6); }
        }
        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
        @keyframes bounce-custom {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .animate-bounce-slow {
          animation: bounce-custom 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
