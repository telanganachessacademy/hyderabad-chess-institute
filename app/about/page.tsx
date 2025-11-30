"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  Trophy, 
  Clock, 
  Target, 
  Heart, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2,
  Lightbulb,
  GraduationCap
} from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  // 1. Team Data
  const teamMembers = [
    {
      name: "Pravin Kumar",
      title: "Founder & Head Coach",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400&h=400", 
      bio: "FIDE Rated player with a passion for transforming young minds into strategic thinkers.",
      achievements: ["FIDE Rated", "10+ Years Experience", "Trained 2000+ Students"],
    },
    {
      name: "Sarah Williams",
      title: "Creative Director",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400",
      bio: "Leading our Arts & Creative workshops to help students think outside the box.",
      achievements: ["MFA in Fine Arts", "Child Psychology Expert", "Art Therapy Certified"],
    },
    {
      name: "David Chen",
      title: "Speed Cubing Expert",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400&h=400",
      bio: "Can solve a 3x3 in under 10 seconds. Teaches algorithms and pattern recognition.",
      achievements: ["National Cuber", "Algorithm Specialist", "Speed Logic Coach"],
    },
    {
      name: "Michael Ross",
      title: "Senior Chess Instructor",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400&h=400",
      bio: "Specializes in Opening Theory and preparing students for competitive tournaments.",
      achievements: ["FIDE Master", "State Champion", "Tournament Director"],
    },
  ];

  // 2. Journey/Timeline Data with Photos
  const journey = [
    {
      year: "2015",
      title: "The First Move",
      text: "We started as a humble offline center in Hyderabad with just 5 chess boards and a dream to popularize the game.",
      image: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&q=80&w=800&h=600"
    },
    {
      year: "2019",
      title: "Expanding Horizons",
      text: "Recognizing the need for holistic growth, we introduced Rubik's Cube and Handwriting classes, becoming a complete 'Universe' for skills.",
      image: "https://images.unsplash.com/photo-1580894908361-967195033215?auto=format&fit=crop&q=80&w=800&h=600"
    },
    {
      year: "2023",
      title: "Global Reach",
      text: "With the launch of our advanced online platform, Pravins Universe now empowers students across USA, UK, and Australia.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800&h=600"
    }
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-white selection:bg-violet-500/30">
      <Navigation />

      {/* =======================
          1. HERO SECTION
      ======================== */}
      <section className="relative pt-40 pb-20 px-6 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-violet-900/20 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-cyan-400 text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            <span>Since 2015</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            We Build <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400">
              Future Grandmasters
            </span>
          </h1>
          
          <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Pravins Universe is not just an academy; it’s a launchpad. 
            We combine ancient strategy with modern pedagogy to unlock your child's true potential.
          </p>
        </div>
      </section>

      {/* =======================
          2. STATS BAR
      ======================== */}
      <section className="border-y border-slate-800 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Students", value: "5000+", icon: Users },
            { label: "Tournaments", value: "120+", icon: Trophy },
            { label: "Instructors", value: "25+", icon: GraduationCap },
            { label: "Experience", value: "10 Years", icon: Clock },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <stat.icon className="w-6 h-6 text-violet-500 mb-2" />
              <span className="text-3xl font-bold text-white">{stat.value}</span>
              <span className="text-sm text-slate-500 uppercase tracking-wider">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* =======================
          3. OUR METHODOLOGY (NEW SECTION)
      ======================== */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">The Universe Methodology</h2>
          <p className="text-slate-400">How we turn beginners into masters.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Learn",
              desc: "Structured curriculum designed by FIDE masters, focusing on strong fundamentals.",
              icon: Lightbulb,
              color: "text-yellow-400"
            },
            {
              title: "Practice",
              desc: "Daily puzzles, interactive drills, and AI-powered analysis to sharpen skills.",
              icon: Target,
              color: "text-cyan-400"
            },
            {
              title: "Compete",
              desc: "Regular internal tournaments and guidance for state/national championships.",
              icon: Trophy,
              color: "text-fuchsia-400"
            }
          ].map((item, idx) => (
            <div key={idx} className="p-8 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors">
              <div className={`w-12 h-12 rounded-xl bg-slate-950 flex items-center justify-center mb-6 ${item.color}`}>
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
              <p className="text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* =======================
          4. PHOTO JOURNEY (ZIG-ZAG)
      ======================== */}
      <section className="py-24 bg-slate-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 space-y-24">
          <div className="text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white">Our Journey</h2>
          </div>

          {journey.map((item, index) => (
            <div key={index} className={`flex flex-col lg:flex-row items-center gap-12 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              {/* Image Side */}
              <div className="flex-1 relative group w-full">
                <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-2xl transform rotate-3 scale-105 opacity-30 group-hover:rotate-2 transition-transform duration-500" />
                <div className="relative h-64 sm:h-80 w-full rounded-2xl overflow-hidden border border-slate-700 shadow-2xl">
                  <Image 
                    src={item.image} 
                    alt={item.title}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>

              {/* Text Side */}
              <div className="flex-1 space-y-4">
                <span className="text-cyan-400 font-bold text-lg tracking-wide">{item.year}</span>
                <h3 className="text-3xl font-bold text-white">{item.title}</h3>
                <p className="text-slate-300 text-lg leading-relaxed">
                  {item.text}
                </p>
                <ul className="space-y-2 pt-2">
                  <li className="flex items-center text-slate-400 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mr-2" />
                    Milestone achieved
                  </li>
                  <li className="flex items-center text-slate-400 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mr-2" />
                    Community grew by 200%
                  </li>
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =======================
          5. TEAM GRID WITH PHOTOS
      ======================== */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Meet The Masters</h2>
          <p className="text-xl text-slate-400">Experts dedicated to your growth.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, idx) => (
            <div key={idx} className="group relative bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-violet-500/50 transition-all">
              {/* Image */}
              <div className="h-64 relative overflow-hidden">
                <Image 
                  src={member.image} 
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4">
                   <p className="text-white font-bold text-lg">{member.name}</p>
                   <p className="text-cyan-400 text-sm font-medium">{member.title}</p>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-4 space-y-3">
                <p className="text-slate-400 text-sm line-clamp-2">
                  {member.bio}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {member.achievements.slice(0, 2).map((tag, i) => (
                    <span key={i} className="text-[10px] uppercase font-bold px-2 py-1 bg-slate-800 rounded text-slate-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =======================
          6. "LIFE AT UNIVERSE" (BENTO GRID)
      ======================== */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-6">
           <div className="flex flex-col md:flex-row justify-between items-end mb-12">
              <div>
                 <h2 className="text-4xl font-bold text-white mb-2">Life at the Academy</h2>
                 <p className="text-slate-400">Capturing moments of focus, victory, and creativity.</p>
              </div>
              <Button variant="outline" className="mt-4 md:mt-0 border-slate-700 text-slate-300">
                View Full Gallery <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
           </div>

           {/* Bento Grid */}
           <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-[600px] md:h-[500px]">
              {/* Large Item */}
              <div className="md:col-span-2 md:row-span-2 relative rounded-2xl overflow-hidden border border-slate-700 group">
                <Image 
                  src="https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&q=80&w=800&h=800" 
                  alt="Tournament" 
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <span className="px-2 py-1 bg-violet-600 text-white text-xs font-bold rounded mb-2 inline-block">Event</span>
                  <h3 className="text-xl font-bold text-white">Annual Championship</h3>
                </div>
              </div>

              {/* Wide Item Top */}
              <div className="md:col-span-2 relative rounded-2xl overflow-hidden border border-slate-700 group">
                <Image 
                  src="https://images.unsplash.com/photo-1596495577886-d920f1fb7238?auto=format&fit=crop&q=80&w=800&h=400" 
                  alt="Classroom" 
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                 <div className="absolute bottom-4 left-4">
                  <h3 className="text-lg font-bold text-white drop-shadow-md">Interactive Classes</h3>
                </div>
              </div>

              {/* Small Item Bottom Left */}
              <div className="relative rounded-2xl overflow-hidden border border-slate-700 group">
                <Image 
                  src="https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=400&h=400" 
                  alt="Arts" 
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                 <div className="absolute bottom-4 left-4">
                  <h3 className="text-sm font-bold text-white drop-shadow-md">Creative Arts</h3>
                </div>
              </div>

              {/* Small Item Bottom Right */}
              <div className="relative rounded-2xl overflow-hidden border border-slate-700 group">
                <Image 
                  src="https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&q=80&w=400&h=400" 
                  alt="Awards" 
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                 <div className="absolute bottom-4 left-4">
                  <h3 className="text-sm font-bold text-white drop-shadow-md">Trophies</h3>
                </div>
              </div>
           </div>
        </div>
      </section>

      {/* =======================
          7. CTA / VALUES
      ======================== */}
      <section className="py-24 px-6 bg-gradient-to-b from-slate-950 to-indigo-950/20">
        <div className="max-w-5xl mx-auto text-center bg-slate-900/50 border border-slate-800 rounded-3xl p-8 md:p-16 backdrop-blur-md relative overflow-hidden">
          {/* Abstract Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 blur-[80px] rounded-full pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-violet-500/10 blur-[80px] rounded-full pointer-events-none" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Make Your Move?
            </h2>
            <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
              Whether you are looking for serious competition training or a fun creative outlet, 
              Pravins Universe has a spot for you.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
               <Button className="bg-white text-slate-900 hover:bg-slate-200 text-lg px-8 py-6 rounded-xl font-bold">
                  Book Free Demo
               </Button>
               <Button variant="outline" className="border-slate-600 text-white hover:bg-slate-800 text-lg px-8 py-6 rounded-xl">
                  Contact Support
               </Button>
            </div>

            <div className="mt-12 flex items-center justify-center gap-8 text-slate-500 text-sm">
               <div className="flex items-center gap-2">
                 <Heart className="w-4 h-4 text-red-500" /> Passionate Coaches
               </div>
               <div className="flex items-center gap-2">
                 <CheckCircle2 className="w-4 h-4 text-green-500" /> Proven Results
               </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}