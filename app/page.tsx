import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { FeaturedCourses } from "@/components/featured-courses"
import { Testimonials } from "@/components/testimonials"
import { Footer } from "@/components/footer"
import { FAQSection } from "@/components/chessMoveOfTheDay"
import { BenefitsSection } from "@/components/benefit"
import { CTASection } from "@/components/cta"
import {
  Menu,
  X,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Sparkles,
  Trophy,
  Users,
  Video,
  Brain,
  Palette,
  MonitorPlay,
  Puzzle,
  CheckCircle2,
  Star,
  Rocket,
  Target,
  MapPin,
  Clock,
  Phone,
  Mail,
  Navigation as NavIcon,
  Heart,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
} from "lucide-react";


export function LearningPath() {
  const steps = [
    { 
      title: "The Explorer", 
      level: "Beginner", 
      desc: "Learning the basics, movement rules, and fundamental puzzles.", 
      icon: <Rocket className="w-6 h-6" />, 
      // Light theme specific styling
      iconColor: "text-cyan-600",
      bgStyle: "bg-cyan-50 border-cyan-100",
      lineGradient: "from-cyan-500"
    },
    { 
      title: "The Strategist", 
      level: "Intermediate", 
      desc: "Mastering tactics, opening theories, and middle-game planning.", 
      icon: <Target className="w-6 h-6" />, 
      iconColor: "text-violet-600",
      bgStyle: "bg-violet-50 border-violet-100",
      lineGradient: "via-violet-500"
    },
    { 
      title: "The Master", 
      level: "Advanced", 
      desc: "Advanced endgames, positional play, and tournament psychology.", 
      icon: <Trophy className="w-6 h-6" />, 
      iconColor: "text-amber-600", // Switched yellow to amber for better visibility on white
      bgStyle: "bg-amber-50 border-amber-100",
      lineGradient: "to-amber-500"
    },
  ];

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden border-t border-slate-200">
      
      {/* Background Connecting Line (Desktop) */}
      <div className="hidden md:block absolute top-1/2 left-0 w-full h-1.5 bg-gradient-to-r from-cyan-200 via-violet-200 to-amber-200 -translate-y-1/2 z-0 opacity-60" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-violet-600 font-bold tracking-wider text-sm uppercase bg-violet-50 px-3 py-1 rounded-full border border-violet-100">
            Curriculum
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mt-4 tracking-tight">
            Your Path to <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600">Victory</span>
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative group">
              
              {/* Card Container */}
              <div className="bg-white border border-slate-200 p-8 rounded-3xl relative z-10 hover:-translate-y-2 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 hover:border-violet-200">
                
                {/* Icon Badge */}
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center border ${step.bgStyle} ${step.iconColor} mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                  {step.icon}
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <span className={`text-xs font-bold uppercase tracking-widest ${step.iconColor}`}>
                    {step.level}
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900 group-hover:text-violet-700 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-sm font-medium">
                    {step.desc}
                  </p>
                </div>

                {/* Big Watermark Number */}
                <div className="absolute top-4 right-6 text-7xl font-black text-slate-100 select-none -z-10 group-hover:text-slate-50 transition-colors">
                  0{idx + 1}
                </div>
              </div>

              {/* Hover Glow Effect */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-400 via-violet-400 to-amber-400 rounded-3xl blur opacity-0 group-hover:opacity-15 transition duration-500 z-0" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <FeaturedCourses />
      <LearningPath/>
      <BenefitsSection/>
      <Testimonials />
      <FAQSection/>
      <CTASection/>
      <Footer />
      
    </main>
  )
}
