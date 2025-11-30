"use client";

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
  Puzzle,
  Palette
} from "lucide-react";
import Link from "next/link";

export default function CoursesPage() {
  const courses = [
    {
      id: 1,
      icon: Crown,
      title: "Beginner Mastery",
      description:
        "Perfect for those just starting their chess journey. Learn the fundamentals from piece movement to basic tactics.",
      price: "Rs 5000",
      originalPrice: "Rs 7000",
      duration: "1 month",
      level: "Beginner",
      students: 1250,
      rating: 4.9,
      features: [
        "Basic rules and chess notation",
        "Opening principles and development",
        "Elementary tactics (pins, forks, skewers)",
        "Basic endgame patterns",
        "Chess etiquette and tournament rules",
        "Practice games with feedback",
      ],
      highlights: ["Most Popular", "Best for Beginners"],
      category: "Chess",
      color: "from-violet-500 to-indigo-500",
      bgLight: "bg-violet-50",
      borderLight: "border-violet-100"
    },
    {
      id: 2,
      icon: Target,
      title: "Intermediate Strategy",
      description: "Develop your positional understanding and tactical awareness to compete at club level.",
      price: "Rs 15000",
      originalPrice: "Rs 20000",
      duration: "3 months",
      level: "Intermediate",
      students: 890,
      rating: 4.8,
      features: [
        "Advanced positional concepts",
        "Complex tactical combinations",
        "Pawn structure analysis",
        "Middlegame planning and strategy",
        "Opening repertoire building",
        "Endgame technique refinement",
      ],
      highlights: ["Club Level", "Strategy Focus"],
      category: "Chess",
      color: "from-blue-500 to-cyan-500",
      bgLight: "bg-blue-50",
      borderLight: "border-blue-100"
    },
    {
      id: 3,
      icon: Trophy,
      title: "Advanced Mastery",
      description: "Master complex strategies and compete at tournament level with advanced techniques.",
      price: "Rs 30000",
      originalPrice: "Rs 4000",
      duration: "6 months",
      level: "Advanced",
      students: 456,
      rating: 4.9,
      features: [
        "Deep strategic understanding",
        "Complex endgame mastery",
        "Advanced opening theory",
        "Tournament preparation",
        "Psychological aspects of chess",
        "Master-level game analysis",
      ],
      highlights: ["Tournament Ready", "Master Level"],
      category: "Chess",
      color: "from-amber-500 to-orange-500", // Adjusted to Amber for visibility
      bgLight: "bg-amber-50",
      borderLight: "border-amber-100"
    },
    {
      id: 4,
      icon: Puzzle,
      title: "Speed Cubing",
      description: "Unlock the secrets of the cube. Learn algorithms, finger tricks, and pattern recognition.",
      price: "Rs 5000",
      originalPrice: "Rs 6000",
      duration: "1 month",
      level: "All Ages",
      students: 2100,
      rating: 4.9,
      features: [
        "Layer-by-layer method",
        "Advanced CFOP algorithms",
        "Finger trick optimization",
        "Memory techniques",
        "Speed drills",
        "Competition rules",
      ],
      highlights: ["Logic Building", "Fun & Fast"],
      category: "Logic",
      color: "from-emerald-500 to-green-500",
      bgLight: "bg-emerald-50",
      borderLight: "border-emerald-100"
    },
    {
      id: 5,
      icon: Palette,
      title: "Creative Arts",
      description: "Express yourself through colors and strokes. A course designed to boost imagination.",
      price: "Rs 8000",
      originalPrice: "Rs 10000",
      duration: "2 months",
      level: "Kids",
      students: 678,
      rating: 4.7,
      features: [
        "Color theory fundamentals",
        "Sketching and shading",
        "Watercolors and acrylics",
        "Creative visualization",
        "Art history basics",
        "Portfolio creation",
      ],
      highlights: ["Creativity", "Expression"],
      category: "Arts",
      color: "from-pink-500 to-rose-500",
      bgLight: "bg-pink-50",
      borderLight: "border-pink-100"
    },
    {
      id: 6,
      icon: Star,
      title: "Endgame Excellence",
      description: "Master the art of endgames with comprehensive study of all major endings.",
      price: "Rs 10000",
      originalPrice: "Rs 15000",
      duration: "2 months",
      level: "Intermediate+",
      students: 534,
      rating: 4.8,
      features: [
        "All major endgame types",
        "Calculation techniques",
        "Practical endgame play",
        "Endgame databases usage",
        "Converting advantages",
        "Defensive techniques",
      ],
      highlights: ["Endgame Focus", "Practical Skills"],
      category: "Chess",
      color: "from-fuchsia-500 to-purple-500",
      bgLight: "bg-fuchsia-50",
      borderLight: "border-fuchsia-100"
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 selection:bg-violet-200 selection:text-violet-900">
      <Navigation />

      {/* =======================
          1. HERO SECTION
      ======================== */}
      <section className="relative pt-40 pb-16 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
        {/* Background Effects (Light Mode) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-violet-200/50 rounded-full blur-[100px] pointer-events-none mix-blend-multiply" />

        <div className="relative z-10 max-w-7xl mx-auto">
          <span className="inline-flex items-center py-1.5 px-4 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-700 text-sm font-semibold tracking-wide mb-6 shadow-sm">
            <BookOpen className="w-3.5 h-3.5 inline mr-2 fill-cyan-700" /> Learning Programs
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight text-slate-900">
            Explore Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-cyan-600">Courses</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8 leading-relaxed font-medium">
            From the strategy of Chess to the logic of Cubing and the creativity of Arts. 
            Choose the perfect path for your skill level.
          </p>
        </div>
      </section>

      {/* =======================
          2. COURSES GRID
      ======================== */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8">
          {courses.map((course) => {
            const Icon = course.icon;
            return (
              <Card key={course.id} className="relative group bg-white border-slate-200 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 hover:border-violet-200 transition-all duration-300 overflow-hidden rounded-[2rem]">
                {/* Top Border Gradient */}
                <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${course.color}`} />
                
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      {/* Icon Box */}
                      <div className={`p-3.5 rounded-2xl bg-gradient-to-br ${course.color} shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      
                      <div>
                        <CardTitle className="text-2xl font-bold text-slate-900 group-hover:text-violet-700 transition-colors">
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

                    <div className="text-right">
                      <div className="flex flex-col items-end">
                        <span className="text-2xl font-bold text-slate-900">{course.price}</span>
                        <span className="text-sm text-slate-400 font-medium line-through decoration-slate-400">{course.originalPrice}</span>
                      </div>
                    </div>
                  </div>

                  {/* Highlights Badges */}
                  <div className="flex flex-wrap gap-2 mt-5">
                    {course.highlights.map((highlight, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-md text-[10px] uppercase font-bold tracking-wider bg-slate-50 text-slate-600 border border-slate-200">
                        {highlight}
                      </span>
                    ))}
                  </div>

                  <CardDescription className="text-slate-600 mt-4 text-base leading-relaxed font-medium">
                    {course.description}
                  </CardDescription>
                  
                  {/* Meta Info */}
                  <div className="flex items-center gap-6 text-sm text-slate-500 font-semibold mt-5 pt-5 border-t border-slate-100">
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-violet-500" />
                      {course.duration}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="h-4 w-4 text-cyan-500" />
                      {course.students} Students
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6 pt-2">
                  <div className={`p-5 rounded-2xl ${course.bgLight} border ${course.borderLight}`}>
                    <h4 className="text-slate-900 font-bold mb-3 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-violet-600 fill-violet-600" />
                      What You'll Learn
                    </h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {course.features.map((feature, idx) => (
                        <li key={idx} className="text-slate-700 flex items-start text-sm font-medium">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 mr-2 mt-0.5 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex gap-4 pt-2">
                    <Button className="flex-1 bg-slate-900 hover:bg-violet-700 text-white font-bold py-6 rounded-xl shadow-lg shadow-slate-900/10 transition-all hover:scale-[1.02]" asChild>
                      <Link href="/book-demo">Enroll Now</Link>
                    </Button>
                    <Button variant="outline" className="flex-1 bg-white border-2 border-slate-200 text-slate-700 hover:border-violet-200 hover:text-violet-700 hover:bg-violet-50 py-6 rounded-xl font-semibold transition-all" asChild>
                      <Link href="/book-demo">Details</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* =======================
          3. VALUE PROPOSITION
      ======================== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">
            Why Choose Our Academy?
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-12 font-medium">
            Experience the difference with our proven teaching methodology and holistic approach.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="p-8 rounded-[2rem] bg-slate-50 border border-slate-200 hover:border-violet-200 hover:shadow-xl hover:shadow-slate-200/40 transition-all duration-300 group hover:-translate-y-1">
              <div className="mx-auto mb-5 p-4 bg-white border border-slate-100 rounded-2xl w-fit group-hover:scale-110 transition-transform shadow-sm">
                <Users className="h-8 w-8 text-violet-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Expert Instructors</h3>
              <p className="text-slate-600 text-sm leading-relaxed font-medium">
                Learn directly from FIDE masters and experienced tournament players who are passionate about teaching.
              </p>
            </div>
            
            {/* Card 2 */}
            <div className="p-8 rounded-[2rem] bg-slate-50 border border-slate-200 hover:border-cyan-200 hover:shadow-xl hover:shadow-slate-200/40 transition-all duration-300 group hover:-translate-y-1">
              <div className="mx-auto mb-5 p-4 bg-white border border-slate-100 rounded-2xl w-fit group-hover:scale-110 transition-transform shadow-sm">
                <Target className="h-8 w-8 text-cyan-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Personalized Learning</h3>
              <p className="text-slate-600 text-sm leading-relaxed font-medium">
                Curriculum tailored to your specific skill level, pace, and goals. No "one size fits all" approach.
              </p>
            </div>
            
            {/* Card 3 */}
            <div className="p-8 rounded-[2rem] bg-slate-50 border border-slate-200 hover:border-fuchsia-200 hover:shadow-xl hover:shadow-slate-200/40 transition-all duration-300 group hover:-translate-y-1">
              <div className="mx-auto mb-5 p-4 bg-white border border-slate-100 rounded-2xl w-fit group-hover:scale-110 transition-transform shadow-sm">
                <Trophy className="h-8 w-8 text-fuchsia-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Proven Results</h3>
              <p className="text-slate-600 text-sm leading-relaxed font-medium">
                95% of our students improve their rating significantly within 3 months of joining our structured programs.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}