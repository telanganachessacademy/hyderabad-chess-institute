"use client";

import { Trophy, Clock, Users, CheckCircle2, ArrowRight, Star, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function FeaturedCourses() {
  const courses = [
    {
      title: "Beginner Chess Course",
      category: "Foundation",
      level: "Beginner",
      duration: "4 weeks",
      students: "50+",
      rating: 4.9,
      price: "₹2,999",
      icon: <Sparkles className="w-6 h-6 text-white" />,
      // Blue-Cyan Gradient for beginners
      gradient: "bg-gradient-to-br from-cyan-500 to-blue-600",
      features: ["Basic rules and movements", "Opening principles", "Tactical patterns", "Endgame basics"],
    },
    {
      title: "Intermediate Training",
      category: "Strategy",
      level: "Intermediate",
      duration: "8 weeks",
      students: "30+",
      rating: 4.8,
      price: "₹4,999",
      icon: <Trophy className="w-6 h-6 text-white" />,
      // Violet-Purple Gradient for intermediate
      gradient: "bg-gradient-to-br from-violet-500 to-purple-600",
      features: ["Advanced tactics", "Positional understanding", "Opening repertoire", "Tournament play"],
    },
    {
      title: "Advanced Masterclass",
      category: "Elite",
      level: "Advanced",
      duration: "12 weeks",
      students: "15+",
      rating: 5.0,
      price: "₹7,999",
      icon: <Star className="w-6 h-6 text-white fill-white" />,
      // Fuchsia-Pink Gradient for advanced
      gradient: "bg-gradient-to-br from-fuchsia-500 to-pink-600",
      features: ["Master-level analysis", "Psychological preparation", "Advanced endgames", "Personal coaching"],
    },
  ];

  return (
    <section id="courses" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="text-center md:text-left">
            <span className="text-[#2B6CB0] font-bold tracking-wider text-sm uppercase">
              Our Programs
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-2">
              Master the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2B6CB0] to-purple-600">Game</span>
            </h2>
            <p className="mt-4 text-slate-600 max-w-2xl text-lg">
              Choose from our comprehensive chess training programs designed for every skill level.
            </p>
          </div>
          <Link href="/courses">
            <Button variant="outline" className="hidden md:flex border-slate-200 text-slate-600 hover:text-[#2B6CB0] hover:bg-slate-50 hover:border-[#2B6CB0] transition-all rounded-xl">
              View All Courses <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {courses.map((course, idx) => (
            <div 
              key={idx} 
              className="group relative flex flex-col rounded-3xl overflow-hidden bg-slate-50 border border-slate-200 hover:border-[#2B6CB0]/30 hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image/Gradient Area */}
              <div className={`h-40 w-full ${course.gradient} p-6 flex flex-col justify-between relative overflow-hidden`}>
                
                {/* Decorative Pattern Overlay */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] bg-[length:16px_16px]" />

                {/* Top Row: Badge & Icon */}
                <div className="flex justify-between items-start z-10">
                  <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-semibold border border-white/10">
                    {course.category}
                  </span>
                  <div className="bg-white/20 backdrop-blur-md p-2 rounded-xl shadow-sm group-hover:scale-110 transition-transform duration-300">
                    {course.icon}
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white tracking-tight z-10">{course.title}</h3>
              </div>
              
              {/* Content Body */}
              <div className="p-7 flex-1 flex flex-col">
                
                {/* Stats Row */}
                <div className="flex items-center justify-between text-slate-500 text-sm mb-6 pb-6 border-b border-slate-100">
                  <div className="flex items-center gap-1.5" title="Duration">
                    <Clock className="w-4 h-4 text-[#2B6CB0]" />
                    <span className="font-medium">{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5" title="Students Enrolled">
                    <Users className="w-4 h-4 text-[#2B6CB0]" />
                    <span className="font-medium">{course.students}</span>
                  </div>
                  <div className="flex items-center gap-1.5" title="Rating">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span className="font-medium">{course.rating}</span>
                  </div>
                </div>
                
                {/* Features List */}
                <ul className="space-y-3 mb-8 flex-1">
                  {course.features.map((feature, i) => (
                    <li key={i} className="flex items-start text-slate-600 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2.5 mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Pricing & CTA */}
                <div className="mt-auto">
                  <div className="flex items-end gap-2 mb-4">
                    <span className="text-3xl font-bold text-slate-900">{course.price}</span>
                    <span className="text-slate-400 text-sm font-medium mb-1.5">/ course</span>
                  </div>
                  
                  <Link href="/contact" className="block w-full">
                    <Button className="w-full bg-white border-2 border-slate-200 text-slate-700 hover:border-[#2B6CB0] hover:text-[#2B6CB0] hover:bg-slate-50 group font-semibold transition-all duration-300 shadow-sm rounded-xl py-6">
                      Enroll Now
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile View All Button */}
        <div className="mt-12 text-center md:hidden">
           <Link href="/courses">
            <Button variant="outline" className="border-slate-200 text-slate-600 hover:text-[#2B6CB0] w-full rounded-xl py-6">
              View All Courses <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>

      </div>
    </section>
  );
}