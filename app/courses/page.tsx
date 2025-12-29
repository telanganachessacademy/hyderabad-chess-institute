"use client";

import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Crown,
  Target,
  Trophy,
  Users,
  Clock,
  BookOpen,
  Star,
  CheckCircle2,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Calendar,
  GraduationCap
} from "lucide-react";
import Link from "next/link";

export default function CoursesPage() {
  // State for toggling "Show More" features per course
  const [expandedCourses, setExpandedCourses] = useState<{ [key: number]: boolean }>({});

  const toggleFeatures = (index: number) => {
    setExpandedCourses((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  // Data from Input B
  const courses = [
    {
      id: 1,
      title: "Beginner Level – 1",
      level: "Beginner",
      duration: "3 Months",
      price: "₹15,000",
      students: "50+",
      rating: "4.9",
      icon: BookOpen,
      category: "Foundation",
      color: "from-cyan-500 to-blue-500",
      bgLight: "bg-cyan-50",
      borderLight: "border-cyan-100",
      description: "Perfect for complete beginners starting their chess journey. Learn the absolute basics and rules.",
      features: [
        "Introduction to Chess & Board setup",
        "Movement & Value of Pieces",
        "Rules, Capture and Exchange",
        "Files, Ranks, Diagonals, Center",
        "Checkmate and Stalemate",
        "Castling, Pawn Promotion, En Passant",
      ],
      schedule: "2 classes / week (1.5 hrs)",
      ageGroup: "6+ years",
      classSize: "8-10 students",
    },
    {
      id: 2,
      title: "Beginner Level – 2",
      level: "Beginner",
      duration: "3 Months",
      price: "₹15,000",
      students: "45+",
      rating: "4.8",
      icon: BookOpen,
      category: "Foundation",
      color: "from-cyan-500 to-blue-500",
      bgLight: "bg-cyan-50",
      borderLight: "border-cyan-100",
      description: "Builds on basics with a focus on elementary checkmates and simple tactical motifs.",
      features: [
        "Elementary Checkmates (King+Queen, etc.)",
        "Check Combination",
        "Checkmate in 1 & 2 moves",
        "Basic Pin & Fork tactics",
        "King + 2 Rooks vs King",
        "King + 2 Bishops vs King",
      ],
      schedule: "2 classes / week (1.5 hrs)",
      ageGroup: "6+ years",
      classSize: "8-10 students",
    },
    {
      id: 3,
      title: "Intermediate Level – 1",
      level: "Intermediate",
      duration: "4 Months",
      price: "₹20,000",
      students: "40+",
      rating: "4.8",
      icon: Target,
      category: "Tactics",
      color: "from-violet-500 to-purple-500",
      bgLight: "bg-violet-50",
      borderLight: "border-violet-100",
      description: "Introduces intermediate players to advanced tactics like pins, forks, and double attacks.",
      features: [
        "Absolute & Relative Pins",
        "Fork & Double Attack",
        "Checkmate in 3 & 4 moves",
        "Discovered Check",
        "Tactical vision training",
        "Calculation basics",
      ],
      schedule: "3 classes / week (2 hrs)",
      ageGroup: "8+ years",
      classSize: "6-8 students",
    },
    {
      id: 4,
      title: "Intermediate Level – 2",
      level: "Intermediate",
      duration: "4 Months",
      price: "₹20,000",
      students: "40+",
      rating: "4.8",
      icon: Target,
      category: "Strategy",
      color: "from-violet-500 to-purple-500",
      bgLight: "bg-violet-50",
      borderLight: "border-violet-100",
      description: "Focuses on opening basics, center control, and developing a strategic mindset.",
      features: [
        "Opening Basics & Center Control",
        "Development & Coordination",
        "Giuoco Piano (King Pawn Opening)",
        "Placing pieces on good squares",
        "Discovered Check patterns",
        "Continuation of tactical drills",
      ],
      schedule: "3 classes / week (2 hrs)",
      ageGroup: "8+ years",
      classSize: "6-8 students",
    },
    {
      id: 5,
      title: "Intermediate Level – 3",
      level: "Intermediate",
      duration: "4 Months",
      price: "₹20,000",
      students: "35+",
      rating: "4.8",
      icon: Target,
      category: "Tactics II",
      color: "from-violet-500 to-purple-500",
      bgLight: "bg-violet-50",
      borderLight: "border-violet-100",
      description: "Deepens tactical understanding with complex motifs like decoys, x-rays, and interference.",
      features: [
        "Discovered Attack",
        "Decoy & Attraction",
        "X-Ray attacks",
        "Interference",
        "Overworked piece exploitation",
        "Complex combination solving",
      ],
      schedule: "3 classes / week (2 hrs)",
      ageGroup: "8+ years",
      classSize: "6-8 students",
    },
    {
      id: 6,
      title: "Intermediate Level – 4",
      level: "Intermediate",
      duration: "4 Months",
      price: "₹20,000",
      students: "35+",
      rating: "4.8",
      icon: Target,
      category: "Strategy II",
      color: "from-violet-500 to-purple-500",
      bgLight: "bg-violet-50",
      borderLight: "border-violet-100",
      description: "Covers opening preparation, pawn structures, and advanced positional concepts.",
      features: [
        "Opening Repertoire preparation",
        "Open files and Diagonals",
        "Pawn Structures (Isolated, Doubled, etc.)",
        "Passed & Backward Pawns",
        "Zugzwang & Clearance",
        "Double Check patterns",
      ],
      schedule: "3 classes / week (2 hrs)",
      ageGroup: "8+ years",
      classSize: "6-8 students",
    },
    {
      id: 7,
      title: "Advanced Level – 1",
      level: "Advanced",
      duration: "6 Months",
      price: "₹30,000",
      students: "25+",
      rating: "4.9",
      icon: Trophy,
      category: "Mastery",
      color: "from-amber-500 to-orange-500",
      bgLight: "bg-amber-50",
      borderLight: "border-amber-100",
      description: "Intensive training for competitive players covering deep analysis and endgame mastery.",
      features: [
        "Types of Centers (Static, Dynamic, etc.)",
        "Advanced Opening Lines",
        "Pawn & Knight Endgames",
        "Prophylaxis & Maneuvering",
        "Greek Gift & Positional Sacrifices",
        "Initiative & Outposts",
        "Rook Lifting & Space Advantage",
        "Exploiting Advantages",
      ],
      schedule: "4 classes / week (2.5 hrs)",
      ageGroup: "12+ years",
      classSize: "4-6 students",
    },
    {
      id: 8,
      title: "Advanced Level – 2",
      level: "Expert",
      duration: "6 Months",
      price: "₹30,000",
      students: "20+",
      rating: "4.9",
      icon: Crown,
      category: "Elite",
      color: "from-fuchsia-500 to-pink-500",
      bgLight: "bg-fuchsia-50",
      borderLight: "border-fuchsia-100",
      description: "Elite training for aspiring masters with a focus on discipline, tournaments, and psychology.",
      features: [
        "Professional Discipline & Homework",
        "Tournament Participation Strategy",
        "Advanced Calculation Training",
        "Psychological Preparation",
        "Grandmaster Game Analysis",
        "Building a Professional Repertoire",
      ],
      schedule: "4 classes / week (2.5 hrs)",
      ageGroup: "12+ years",
      classSize: "4-6 students",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 selection:bg-violet-200 selection:text-violet-900">
      <Navigation />

      {/* =======================
          1. HERO SECTION
      ======================== */}
      <section className="relative pt-40 pb-16 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-violet-200/50 rounded-full blur-[100px] pointer-events-none mix-blend-multiply" />

        <div className="relative z-10 max-w-7xl mx-auto">
          <span className="inline-flex items-center py-1.5 px-4 rounded-full bg-cyan-50 border border-cyan-100 text-[#2B6CB0] text-sm font-semibold tracking-wide mb-6 shadow-sm">
            <BookOpen className="w-3.5 h-3.5 inline mr-2 fill-[#2B6CB0]" /> Structured Curriculum
          </span>
          <h1 className="text-4xl md:text-4xl font-extrabold mb-6 tracking-tight text-slate-900">
            Chess Courses for <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2B6CB0] to-purple-600">Every Level</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8 leading-relaxed font-medium">
            From complete beginners to aspiring grandmasters. Our progressive curriculum ensures you master every aspect of the game.
          </p>
        </div>
      </section>

      {/* =======================
          2. LEVEL SELECTOR (Visual Guide)
      ======================== */}
      <section className="py-8 px-4 max-w-7xl mx-auto">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: "Beginner", desc: "Foundations & Rules", color: "bg-cyan-500" },
              { label: "Intermediate", desc: "Tactics & Strategy", color: "bg-violet-500" },
              { label: "Advanced", desc: "Mastery & Competition", color: "bg-amber-500" },
            ].map((lvl, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full ${lvl.color} flex items-center justify-center text-white font-bold text-xl shadow-md`}>
                  {idx + 1}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{lvl.label}</h3>
                  <p className="text-sm text-slate-500">{lvl.desc}</p>
                </div>
              </div>
            ))}
         </div>
      </section>

      {/* =======================
          3. COURSES GRID
      ======================== */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8">
          {courses.map((course, index) => {
            const Icon = course.icon;
            const isExpanded = expandedCourses[index];
            const visibleFeatures = isExpanded ? course.features : course.features.slice(0, 4);

            return (
              <Card key={course.id} className="relative group bg-white border-slate-200 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 hover:border-[#2B6CB0]/30 transition-all duration-300 overflow-hidden rounded-[2rem]">
                {/* Top Border Gradient */}
                <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${course.color}`} />
                
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-4">
                      {/* Icon Box */}
                      <div className={`p-3.5 rounded-2xl bg-gradient-to-br ${course.color} shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      
                      <div>
                        <CardTitle className="text-2xl font-bold text-slate-900 group-hover:text-[#2B6CB0] transition-colors">
                          {course.title}
                        </CardTitle>
                        <div className="flex items-center gap-3 mt-2">
                          <Badge variant="secondary" className="bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200">
                            {course.level}
                          </Badge>
                          <div className="flex items-center gap-1 text-amber-500">
                            <Star className="h-3.5 w-3.5 fill-current" />
                            <span className="text-sm font-bold text-slate-700">{course.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="text-right hidden sm:block">
                      <div className="flex flex-col items-end">
                        <span className="text-2xl font-bold text-slate-900">{course.price}</span>
                        <span className="text-xs text-slate-400 font-medium">per course</span>
                      </div>
                    </div>
                  </div>

                  <CardDescription className="text-slate-600 mt-4 text-base leading-relaxed font-medium">
                    {course.description}
                  </CardDescription>
                  
                  {/* Meta Info Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs sm:text-sm text-slate-500 font-semibold mt-6 pt-5 border-t border-slate-100">
                    <div className="flex flex-col gap-1">
                      <span className="text-slate-400 text-[10px] uppercase tracking-wider">Duration</span>
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <Clock className="h-3.5 w-3.5 text-[#2B6CB0]" />
                        {course.duration}
                      </div>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-slate-400 text-[10px] uppercase tracking-wider">Students</span>
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <Users className="h-3.5 w-3.5 text-[#2B6CB0]" />
                        {course.students}
                      </div>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-slate-400 text-[10px] uppercase tracking-wider">Age Group</span>
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <GraduationCap className="h-3.5 w-3.5 text-[#2B6CB0]" />
                        {course.ageGroup}
                      </div>
                    </div>
                     <div className="flex flex-col gap-1">
                      <span className="text-slate-400 text-[10px] uppercase tracking-wider">Schedule</span>
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <Calendar className="h-3.5 w-3.5 text-[#2B6CB0]" />
                        {course.schedule.split('(')[0]}
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6 pt-2">
                  <div className={`p-5 rounded-2xl ${course.bgLight} border ${course.borderLight}`}>
                    <h4 className="text-slate-900 font-bold mb-3 flex items-center gap-2 text-sm uppercase tracking-wide">
                      <Sparkles className="w-4 h-4 text-[#2B6CB0] fill-[#2B6CB0]" />
                      Curriculum Highlights
                    </h4>
                    
                    <ul className="grid grid-cols-1 gap-3">
                      {visibleFeatures.map((feature, idx) => (
                        <li key={idx} className="text-slate-700 flex items-start text-sm font-medium">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 mr-2 mt-0.5 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    {/* Show More / Less Button */}
                    {course.features.length > 4 && (
                      <button
                        onClick={() => toggleFeatures(index)}
                        className="mt-4 flex items-center gap-1 text-sm font-bold text-[#2B6CB0] hover:text-[#2B6CB0]/80 transition-colors"
                      >
                        {isExpanded ? (
                          <>Show Less <ChevronUp className="w-4 h-4" /></>
                        ) : (
                          <>View Full Curriculum ({course.features.length - 4}+ topics) <ChevronDown className="w-4 h-4" /></>
                        )}
                      </button>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 pt-2">
                    <Button className="flex-1 bg-slate-900 hover:bg-[#2B6CB0] text-white font-bold py-6 rounded-xl shadow-lg shadow-slate-900/10 transition-all hover:scale-[1.02]" asChild>
                      <Link href="/contact">Book Free Trial</Link>
                    </Button>
                    <Button variant="outline" className="flex-1 bg-white border-2 border-slate-200 text-slate-700 hover:border-[#2B6CB0] hover:text-[#2B6CB0] hover:bg-blue-50 py-6 rounded-xl font-semibold transition-all" asChild>
                      <Link href="/contact">Enquire Now</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* =======================
          4. VALUE PROPOSITION (Why Choose Us)
      ======================== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#2B6CB0] to-indigo-700 text-white rounded-t-[3rem] mt-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-16">
            Why Our Courses Stand Out
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-[2rem] bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300">
              <div className="mx-auto mb-6 p-4 bg-white/20 rounded-2xl w-fit shadow-inner">
                <Users className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Small Class Sizes</h3>
              <p className="text-blue-100 text-sm leading-relaxed font-medium">
                Personalized attention with maximum 6-10 students per class ensures every move is analyzed.
              </p>
            </div>
            
            <div className="p-8 rounded-[2rem] bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300">
              <div className="mx-auto mb-6 p-4 bg-white/20 rounded-2xl w-fit shadow-inner">
                <Target className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Proven Results</h3>
              <p className="text-blue-100 text-sm leading-relaxed font-medium">
                Our students consistently achieve significant rating improvements and tournament success within months.
              </p>
            </div>
            
            <div className="p-8 rounded-[2rem] bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300">
              <div className="mx-auto mb-6 p-4 bg-white/20 rounded-2xl w-fit shadow-inner">
                <BookOpen className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Structured Curriculum</h3>
              <p className="text-blue-100 text-sm leading-relaxed font-medium">
                Carefully designed progressive curriculum that builds skills systematically from foundation to mastery.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}