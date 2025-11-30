"use client";

import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="relative py-24 bg-slate-950 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-violet-900/20 to-cyan-900/20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-violet-600 to-indigo-600 rounded-full blur-[100px] opacity-20 animate-pulse" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
          Ready to Start Your Journey?
        </h2>
        <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
          Whether you want to become a Grandmaster or just solve a cube in seconds, 
          Pravins Universe is the place to be.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button 
            size="lg" 
            className="bg-white text-slate-950 hover:bg-slate-200 font-bold text-lg px-8 py-6 rounded-full shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            asChild
          >
             <a href="/book-demo">Book a Free Demo</a>
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-white/20 text-white hover:bg-white/10 text-lg px-8 py-6 rounded-full backdrop-blur-sm"
            asChild
          >
             <a href="https://wa.me/917893517552" target="_blank">Chat on WhatsApp</a>
          </Button>
        </div>
      </div>
    </section>
  );
}