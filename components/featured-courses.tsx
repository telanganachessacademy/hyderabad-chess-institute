"use client";

import { Trophy, Puzzle, Palette, Users, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FeaturedCourses() {
  const courses = [
    {
      title: "Chess Mastery",
      category: "Strategy",
      level: "Beginner to Advanced",
      icon: <Trophy className="w-6 h-6" />,
      color: "from-cyan-500 to-blue-600",
      features: ["Opening Theory", "Tactical Drills", "Endgame Mastery"],
    },
    {
      title: "Speed Cubing",
      category: "Logic",
      level: "All Ages",
      icon: <Puzzle className="w-6 h-6" />,
      color: "from-violet-500 to-purple-600",
      features: ["Pattern Recognition", "Finger Tricks", "Memory Building"],
    },
    {
      title: "Creative Arts",
      category: "Creativity",
      level: "Kids & Teens",
      icon: <Palette className="w-6 h-6" />,
      color: "from-fuchsia-500 to-pink-600",
      features: ["Drawing & Sketching", "Color Theory", "Imaginative Design"],
    },
  ];

  return (
    <section className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <span className="text-cyan-400 font-semibold tracking-wider text-sm uppercase">
              Our Programs
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mt-2">
              Explore the <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500">Universe</span>
            </h2>
          </div>
          <Button variant="outline" className="border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800">
            View All Courses <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {courses.map((course, idx) => (
            <div key={idx} className="group relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 hover:border-slate-600 transition-all duration-300">
              {/* Image Placeholder Area */}
              <div className={`h-48 w-full bg-gradient-to-br ${course.color} p-6 flex flex-col justify-end relative`}>
                <div className="absolute top-4 right-4 bg-black/20 backdrop-blur-md p-2 rounded-lg text-white/90">
                  {course.icon}
                </div>
                <span className="inline-block px-3 py-1 rounded-full bg-black/20 backdrop-blur-md text-white text-xs font-medium w-fit mb-2">
                  {course.category}
                </span>
                <h3 className="text-2xl font-bold text-white">{course.title}</h3>
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-2 text-slate-400 text-sm mb-6">
                  <Users className="w-4 h-4" />
                  <span>{course.level}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {course.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-slate-300 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-green-500 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button className="w-full bg-slate-800 hover:bg-slate-700 text-white font-semibold">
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