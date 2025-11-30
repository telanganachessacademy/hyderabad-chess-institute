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

function LearningPath() {
  const steps = [
    { title: "The Explorer", level: "Beginner", desc: "Learning the basics, movement rules, and fundamental puzzles.", icon: <Rocket className="w-6 h-6 text-cyan-400" />, color: "border-cyan-500/30 bg-cyan-500/10" },
    { title: "The Strategist", level: "Intermediate", desc: "Mastering tactics, opening theories, and middle-game planning.", icon: <Target className="w-6 h-6 text-violet-400" />, color: "border-violet-500/30 bg-violet-500/10" },
    { title: "The Master", level: "Advanced", desc: "Advanced endgames, positional play, and tournament psychology.", icon: <Trophy className="w-6 h-6 text-yellow-400" />, color: "border-yellow-500/30 bg-yellow-500/10" },
  ];

  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-cyan-900 via-violet-900 to-yellow-900 -translate-y-1/2 z-0" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-violet-400 font-semibold tracking-wider text-sm uppercase">Curriculum</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-2">Your Path to Victory</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative group">
              <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl relative z-10 hover:-translate-y-2 transition-transform duration-300 shadow-xl">
                <div className={`w-14 h-14 rounded-full flex items-center justify-center border ${step.color} mb-6`}>{step.icon}</div>
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{step.level}</span>
                  <h3 className="text-2xl font-bold text-white">{step.title}</h3>
                  <p className="text-slate-400 leading-relaxed text-sm">{step.desc}</p>
                </div>
                <div className="absolute top-4 right-6 text-6xl font-black text-slate-800/30 select-none">0{idx + 1}</div>
              </div>
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-600 to-violet-600 rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-500 z-0" />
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
