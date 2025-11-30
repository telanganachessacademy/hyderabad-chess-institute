"use client";

import { Brain, Palette, MonitorPlay, Trophy } from "lucide-react";

export function BenefitsSection() {
  const benefits = [
    {
      icon: <Brain className="w-8 h-8 text-cyan-400" />,
      title: "Cognitive Development",
      description: "Enhance memory, concentration, and logical thinking through structured chess strategies.",
    },
    {
      icon: <Palette className="w-8 h-8 text-fuchsia-400" />,
      title: "Creative Expression",
      description: "Unlock the inner artist. Our workshops encourage out-of-the-box thinking and creativity.",
    },
    {
      icon: <MonitorPlay className="w-8 h-8 text-violet-400" />,
      title: "Interactive Learning",
      description: "Learn from home with our immersive digital platform, live mentorship, and replayable lessons.",
    },
    {
      icon: <Trophy className="w-8 h-8 text-yellow-400" />,
      title: "Competitive Edge",
      description: "Regular internal tournaments and preparation for state and national level championships.",
    },
  ];

  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-full bg-violet-900/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Why Choose <span className="text-violet-400">Aditya Chess Academy?</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            We don't just teach hobbies; we cultivate life skills.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((item, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-violet-500/50 hover:bg-slate-900 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="mb-6 p-4 rounded-xl bg-slate-950 w-fit border border-slate-800 group-hover:border-violet-500/30 transition-colors">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}