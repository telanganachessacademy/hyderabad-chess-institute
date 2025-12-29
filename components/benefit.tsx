"use client";

import { Brain, Palette, MonitorPlay, Trophy } from "lucide-react";

export function BenefitsSection() {
  const benefits = [
    {
      icon: <Brain className="w-8 h-8 text-cyan-600" />,
      title: "Cognitive Development",
      description: "Enhance memory, concentration, and logical thinking through structured chess strategies.",
      bgAccent: "group-hover:bg-cyan-50",
      borderAccent: "group-hover:border-cyan-200"
    },
    {
      icon: <Palette className="w-8 h-8 text-fuchsia-600" />,
      title: "Creative Expression",
      description: "Unlock the inner artist. Our workshops encourage out-of-the-box thinking and creativity.",
      bgAccent: "group-hover:bg-fuchsia-50",
      borderAccent: "group-hover:border-fuchsia-200"
    },
    {
      icon: <MonitorPlay className="w-8 h-8 text-violet-600" />,
      title: "Interactive Learning",
      description: "Learn from home with our immersive digital platform, live mentorship, and replayable lessons.",
      bgAccent: "group-hover:bg-violet-50",
      borderAccent: "group-hover:border-violet-200"
    },
    {
      icon: <Trophy className="w-8 h-8 text-amber-500" />, // Changed to Amber for visibility on white
      title: "Competitive Edge",
      description: "Regular internal tournaments and preparation for state and national level championships.",
      bgAccent: "group-hover:bg-amber-50",
      borderAccent: "group-hover:border-amber-200"
    },
  ];

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      
      {/* Background Decor - Light Mode */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-full bg-violet-200/30 blur-[120px] pointer-events-none mix-blend-multiply" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600">Hyderabad Chess Institute?</span>
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg font-medium">
            We don't just teach hobbies; we cultivate life skills that shape the future.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((item, index) => (
            <div
              key={index}
              className={`group p-8 rounded-3xl bg-white border border-slate-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-slate-200/50 relative overflow-hidden ${item.borderAccent}`}
            >
              {/* Hover Gradient Overlay */}
              <div className={`absolute inset-0 opacity-0 transition-opacity duration-300 ${item.bgAccent} opacity-30`} />
              
              <div className="relative z-10">
                <div className="mb-6 p-4 rounded-2xl bg-slate-50 w-fit border border-slate-100 group-hover:bg-white group-hover:scale-110 transition-all duration-300 shadow-sm">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm font-medium">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}