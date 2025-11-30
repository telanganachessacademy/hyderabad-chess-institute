"use client";

import { Trophy, Puzzle, Palette, Users, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FeaturedCourses() {
  const courses = [
    {
      title: "Chess Mastery",
      category: "Strategy",
      level: "Beginner to Advanced",
      icon: <Trophy className="w-6 h-6 text-white" />,
      // Updated gradients to be slightly more vibrant for light theme
      gradient: "bg-gradient-to-br from-cyan-500 to-blue-600",
      features: ["Opening Theory", "Tactical Drills", "Endgame Mastery"],
    },
    {
      title: "Speed Cubing",
      category: "Logic",
      level: "All Ages",
      icon: <Puzzle className="w-6 h-6 text-white" />,
      gradient: "bg-gradient-to-br from-violet-500 to-purple-600",
      features: ["Pattern Recognition", "Finger Tricks", "Memory Building"],
    },
    {
      title: "Creative Arts",
      category: "Creativity",
      level: "Kids & Teens",
      icon: <Palette className="w-6 h-6 text-white" />,
      gradient: "bg-gradient-to-br from-fuchsia-500 to-pink-600",
      features: ["Drawing & Sketching", "Color Theory", "Imaginative Design"],
    },
  ];

  return (
    <section className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <span className="text-violet-600 font-bold tracking-wider text-sm uppercase">
              Our Programs
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mt-2">
              Explore the <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-blue-600">Academy</span>
            </h2>
          </div>
          <Button variant="outline" className="border-slate-200 text-slate-600 hover:text-violet-700 hover:bg-slate-50 hover:border-violet-200 transition-all rounded-xl">
            View All Courses <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {courses.map((course, idx) => (
            <div 
              key={idx} 
              className="group relative rounded-3xl overflow-hidden bg-slate-50 border border-slate-200 hover:border-violet-200 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image/Gradient Area */}
              <div className={`h-48 w-full ${course.gradient} p-6 flex flex-col justify-end relative overflow-hidden`}>
                
                {/* Decorative Pattern Overlay */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] bg-[length:16px_16px]" />

                {/* Floating Icon */}
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2.5 rounded-xl shadow-sm group-hover:scale-110 transition-transform duration-300">
                  {course.icon}
                </div>

                {/* Badge */}
                <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-semibold w-fit mb-3 border border-white/10">
                  {course.category}
                </span>

                <h3 className="text-2xl font-bold text-white tracking-tight">{course.title}</h3>
              </div>
              
              {/* Content Body */}
              <div className="p-7">
                <div className="flex items-center gap-2 text-slate-500 text-sm mb-6 font-medium">
                  <Users className="w-4 h-4 text-violet-500" />
                  <span>{course.level}</span>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {course.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-slate-600 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2.5 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button className="w-full bg-white border-2 border-slate-200 text-slate-700 hover:border-violet-600 hover:text-violet-700 hover:bg-violet-50 font-semibold transition-all duration-300 shadow-sm">
                  Learn More
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}