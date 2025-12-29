"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Trophy,
  Star,
  Users,
  Calendar,
  Sparkles,
  Medal,
  GraduationCap,
  Target
} from "lucide-react";
import Link from "next/link";

export default function CoachesPage() {
  const coaches = [
    {
      name: "Tejavath Naresh",
      title: "Head Coach & Founder",
      image: "/naresh.jpg", // Ensure this image exists in public folder
      rating: "FIDE Rated",
      specialization: ["Opening Theory", "Endgame Mastery", "Tournament Prep"],
      achievements: ["FIDE Arbiter", "FIDE Rated Player", "Professional Coach"],
      experience: "15+ Years",
      students: "200+",
      bio: "The visionary founder of our academy. Naresh brings over 15 years of coaching excellence, blending deep theoretical knowledge with practical tournament psychology.",
      color: "from-violet-600 to-indigo-600",
      accent: "text-violet-600",
      bg: "bg-violet-50",
    },
    {
      name: "Tejavath Aruna",
      title: "Senior Coach",
      rating: "2450",
      image: "/coach.png",
      specialization: ["Tactical Training", "Youth Development", "Women's Chess"],
      achievements: ["National Champion", "FIDE Rated Player", "Top Trainer"],
      experience: "12+ Years",
      students: "150+",
      bio: "Specializes in developing young talent. Aruna has a unique ability to simplify complex tactical motifs and has coached multiple national champions.",
      color: "from-emerald-500 to-green-600",
      accent: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      name: "Ranghanathan K S",
      title: "Junior Coach",
      rating: "2400",
      image: "/coach.png",
      specialization: ["Beginner Training", "School Programs", "Online Education"],
      achievements: ["International FIDE Rated", "Curriculum Expert"],
      experience: "8+ Years",
      students: "100+",
      bio: "Ranghanathan brings innovative teaching methods to the board. He excels in online chess education, making remote learning engaging and effective.",
      color: "from-purple-500 to-fuchsia-600",
      accent: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      name: "Kethavath Lokesh",
      title: "Assistant Coach",
      rating: "2300",
      image: "/coach.png",
      specialization: ["Puzzle Solving", "Pattern Recognition", "Rapid Chess"],
      achievements: ["International FIDE Rated", "Rapid Specialist"],
      experience: "6+ Years",
      students: "80+",
      bio: "Known for expertise in tactical training and rapid chess improvement. Lokesh helps students develop quick pattern recognition and calculation skills.",
      color: "from-pink-500 to-rose-600",
      accent: "text-pink-600",
      bg: "bg-pink-50",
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
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-blue-200/40 rounded-full blur-[100px] pointer-events-none mix-blend-multiply" />
        
        <div className="relative z-10 max-w-4xl mx-auto">
          <Badge className="mb-6 bg-white border border-slate-200 text-slate-700 px-4 py-1.5 text-sm shadow-sm hover:bg-slate-50">
            <Sparkles className="w-3.5 h-3.5 mr-2 text-violet-600 fill-violet-600" />
            Meet The Masters
          </Badge>
          <h1 className="text-4xl md:text-4xl font-extrabold mb-6 tracking-tight text-slate-900">
            Guided by <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-blue-600">Experts</span>
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed font-medium">
            Learn from FIDE Arbiters, Rated Players, and experienced educators dedicated to shaping the next generation of champions.
          </p>
        </div>
      </section>

      {/* =======================
          2. COACHES GRID
      ======================== */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {coaches.map((coach, index) => (
              <Card
                key={index}
                className="group relative overflow-hidden rounded-[2.5rem] border-slate-200 bg-white shadow-sm hover:shadow-2xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-500"
              >
                {/* Decorative Top Gradient Line */}
                <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${coach.color}`} />

                {/* Grid Layout within Card */}
                <div className="flex flex-col lg:flex-row h-full">
                  
                  {/* Image Section */}
                  <div className="relative w-full lg:w-2/5 h-64 lg:h-auto overflow-hidden">
                    <img
                      src={coach.image}
                      alt={coach.name}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${coach.color} opacity-20 mix-blend-overlay`} />
                    <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent lg:hidden">
                       <h3 className="text-xl font-bold text-white">{coach.name}</h3>
                       <p className="text-slate-200 text-sm">{coach.title}</p>
                    </div>
                  </div>

                  {/* Content Section */}
                  <CardContent className="flex-1 p-6 lg:p-8 flex flex-col">
                    <div className="hidden lg:block mb-4">
                      <h3 className="text-2xl font-bold text-slate-900 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-slate-900 group-hover:to-slate-600 transition-all">
                        {coach.name}
                      </h3>
                      <p className={`text-sm font-bold uppercase tracking-wide ${coach.accent} opacity-90`}>
                        {coach.title}
                      </p>
                    </div>

                    <p className="text-slate-600 text-sm leading-relaxed mb-6 font-medium">
                      {coach.bio}
                    </p>

                    {/* Stats Row */}
                    <div className="grid grid-cols-3 gap-2 mb-6 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                      <div className="text-center">
                        <div className="flex justify-center mb-1">
                          <Calendar className={`w-4 h-4 ${coach.accent}`} />
                        </div>
                        <div className="text-[10px] uppercase font-bold text-slate-400">Exp</div>
                        <div className="text-sm font-bold text-slate-900">{coach.experience}</div>
                      </div>
                      <div className="text-center border-l border-slate-200">
                        <div className="flex justify-center mb-1">
                          <Users className={`w-4 h-4 ${coach.accent}`} />
                        </div>
                        <div className="text-[10px] uppercase font-bold text-slate-400">Students</div>
                        <div className="text-sm font-bold text-slate-900">{coach.students}</div>
                      </div>
                      <div className="text-center border-l border-slate-200">
                        <div className="flex justify-center mb-1">
                          <Medal className={`w-4 h-4 ${coach.accent}`} />
                        </div>
                        <div className="text-[10px] uppercase font-bold text-slate-400">Rating</div>
                        <div className="text-sm font-bold text-slate-900">{coach.rating}</div>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="mt-auto">
                      <div className="flex flex-wrap gap-2 mb-4">
                        {coach.specialization.map((spec, i) => (
                          <span 
                            key={i} 
                            className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide border bg-white ${coach.accent.replace('text', 'border')} ${coach.accent}`}
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                      
                      {/* Achievements */}
                      <div className="space-y-2 pt-4 border-t border-slate-100">
                        {coach.achievements.slice(0, 2).map((achievement, i) => (
                           <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                              <Trophy className="w-3.5 h-3.5 text-amber-500" />
                              {achievement}
                           </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* =======================
          3. WHY CHOOSE US
      ======================== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
              Hyderabad Chess Institute Advantage
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Our coaching methodology goes beyond just moves on a board. We build character, patience, and strategic thinking.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Star,
                title: "Proven Track Record",
                desc: "Our coaches have trained numerous national and international champions with consistent results over the last decade.",
                color: "text-amber-500"
              },
              {
                icon: Target,
                title: "Personalized Approach",
                desc: "We don't believe in one-size-fits-all. Each coach adapts their teaching style to match individual learning preferences.",
                color: "text-red-500"
              },
              {
                icon: Trophy,
                title: "Competitive Experience",
                desc: "All our coaches are active or former competitive players who understand the psychological pressure of tournaments.",
                color: "text-violet-500"
              },
            ].map((item, idx) => (
              <div key={idx} className="p-8 rounded-[2rem] bg-slate-50 border border-slate-200 hover:border-violet-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 group">
                <div className="w-14 h-14 mx-auto mb-6 bg-white rounded-2xl shadow-sm flex items-center justify-center border border-slate-100 group-hover:scale-110 transition-transform">
                  <item.icon className={`w-7 h-7 ${item.color}`} />
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900 text-center">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed text-center font-medium">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =======================
          4. CTA SECTION
      ======================== */}
      <section className="py-20 px-4 bg-gradient-to-br from-slate-900 to-violet-900 text-white relative overflow-hidden">
        {/* Background Patterns */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6">
            Ready to Master the Game?
          </h2>
          <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl mx-auto">
            Book a trial session with any of our expert coaches and experience the difference professional guidance makes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button className="bg-white text-slate-900 hover:bg-slate-100 hover:text-violet-700 px-8 py-6 text-lg font-bold rounded-xl shadow-lg transition-all hover:scale-105 w-full sm:w-auto">
                <GraduationCap className="w-5 h-5 mr-2" />
                Book Trial Session
              </Button>
            </Link>
            <Link href="/courses">
               <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 hover:text-white px-8 py-6 text-lg font-semibold rounded-xl w-full sm:w-auto">
                View Courses
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}