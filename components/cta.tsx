"use client";

import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

export function CTASection() {
  return (
    <section className="relative py-24 bg-slate-50 overflow-hidden border-t border-slate-100">
      
      {/* 1. Background Visuals (Light Theme) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Subtle Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.5]" 
          style={{
            backgroundImage: `radial-gradient(#cbd5e1 1px, transparent 1px)`,
            backgroundSize: '32px 32px'
          }}
        />
        
        {/* Soft Ambient Glows (Pastel Mix-Blend) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-violet-200/40 rounded-full blur-[120px] mix-blend-multiply" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-200/40 rounded-full blur-[100px] mix-blend-multiply opacity-70" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        
        {/* Decorative Icon */}
        <div className="flex justify-center mb-6">
          <div className="p-3 bg-white rounded-2xl shadow-sm border border-slate-100 animate-bounce duration-[3000ms]">
            <Sparkles className="w-6 h-6 text-violet-600" />
          </div>
        </div>

        <h2 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight leading-tight">
          Ready to Start Your <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600">
            Success Story?
          </span>
        </h2>
        
        <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          Whether you want to become a Grandmaster or just solve a cube in seconds, 
          <strong> Hyderabad Chess Institute</strong> is the place to unlock your potential.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {/* Primary Button */}
          <Button 
            size="lg" 
            className="bg-violet-600 hover:bg-violet-700 text-white font-semibold text-lg px-10 py-7 rounded-2xl shadow-lg shadow-violet-600/20 transition-all hover:scale-105"
            asChild
          >
             <a href="/book-demo">Book a Free Demo</a>
          </Button>

          {/* Secondary Button */}
          <Button 
            size="lg" 
            variant="outline" 
            className="bg-white border-2 border-slate-200 text-slate-700 hover:border-violet-200 hover:text-violet-700 hover:bg-violet-50 text-lg px-10 py-7 rounded-2xl transition-all"
            asChild
          >
             <a href="https://wa.me/917893517552" target="_blank">Chat on WhatsApp</a>
          </Button>
        </div>
      </div>
    </section>
  );
}