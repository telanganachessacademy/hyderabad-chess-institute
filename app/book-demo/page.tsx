"use client";

import type React from "react";
import { useState } from "react";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, Clock, CheckCircle, AlertCircle, Sparkles, Trophy, Users } from "lucide-react";
import Image from "next/image";
import {
  Menu,
  X,
  ChevronDown,
  ChevronUp,
  ArrowRight,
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
  Phone,
  Mail,
  Navigation as NavIcon,
  Heart,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
} from "lucide-react";

import Link from "next/link";

export default function BookDemoPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    preferred_date: "",
    preferred_time: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    { type: "success" | "error"; message: string } | null
  >(null);

  const timeSlots = [
    "9:00 AM",
    "10:00 AM",
    "11:00 AM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
    "5:00 PM",
    "6:00 PM",
    "7:00 PM",
  ];
  
  function LocationSection() {
  return (
    <section className="py-0 md:py-12 bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 bg-slate-900 rounded-none md:rounded-3xl overflow-hidden border-y md:border border-slate-800">
          <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Visit Our Universe</h2>
              <p className="text-slate-400">Experience our state-of-the-art chess labs and creative studios in person.</p>
            </div>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="mt-1 p-2 bg-violet-500/10 rounded-lg h-fit"><MapPin className="w-6 h-6 text-violet-400" /></div>
                <div><h3 className="text-white font-bold text-lg">Kukatpally Branch</h3><p className="text-slate-400 text-sm leading-relaxed mt-1">Plot No. 123, Above Axis Bank,<br />KPHB Colony, Hyderabad, Telangana 500072</p></div>
              </div>
              <div className="flex gap-4">
                <div className="mt-1 p-2 bg-cyan-500/10 rounded-lg h-fit"><MapPin className="w-6 h-6 text-cyan-400" /></div>
                <div><h3 className="text-white font-bold text-lg">Miyapur Branch</h3><p className="text-slate-400 text-sm leading-relaxed mt-1">Suite 404, Galaxy Towers,<br />Miyapur Main Road, Hyderabad, Telangana 500049</p></div>
              </div>
              <div className="flex gap-4 pt-4 border-t border-slate-800">
                <div className="mt-1"><Clock className="w-5 h-5 text-slate-500" /></div>
                <div><h3 className="text-slate-300 font-semibold text-sm">Opening Hours</h3><p className="text-slate-500 text-sm mt-1">Mon - Sat: 10:00 AM - 8:00 PM <br />Sun: 10:00 AM - 1:00 PM</p></div>
              </div>
            </div>
            <div className="flex gap-4">
              <Button variant="outline"><NavIcon className="w-4 h-4 mr-2" /> Get Directions</Button>
              <Button variant="ghost"><Phone className="w-4 h-4 mr-2" /> Call Us</Button>
            </div>
          </div>
          <div className="relative h-[400px] lg:h-auto min-h-[400px] w-full bg-slate-800">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.123456!2d78.38!3d17.48!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sKukatpally%2C%20Hyderabad!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin" 
              width="100%" height="100%" style={{ border: 0, filter: "grayscale(1) contrast(1.2) opacity(0.7)" }} allowFullScreen={true} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0" title="Google Map Location"
            />
            <div className="absolute inset-0 bg-violet-900/10 pointer-events-none mix-blend-overlay" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================
   8. FAQ SECTION
   ========================================= */
function FAQSection() {
  const faqs = [
    { question: "What is the starting age for kids?", answer: "We accept students as young as 5 years old for Chess and Arts. For Cubing, we recommend 7+ years depending on motor skills." },
    { question: "Are classes conducted online or offline?", answer: "We primarily offer high-quality online interactive sessions via Zoom/Meet. We also have offline centers in select locations." },
    { question: "Do you provide a demo class?", answer: "Yes! We offer a free 30-minute assessment and demo session to understand the student's level and interests." },
    { question: "How do I track my child's progress?", answer: "We provide monthly progress reports and organize regular internal tournaments to benchmark performance." }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-slate-950">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className={`rounded-xl border transition-all duration-300 ${openIndex === index ? "bg-slate-900 border-violet-500/50 shadow-[0_0_15px_rgba(139,92,246,0.1)]" : "bg-transparent border-slate-800 hover:border-slate-700"}`}>
              <button className="w-full px-6 py-5 text-left flex items-center justify-between" onClick={() => setOpenIndex(openIndex === index ? null : index)}>
                <span className={`font-medium text-lg ${openIndex === index ? "text-violet-300" : "text-white"}`}>{faq.question}</span>
                {openIndex === index ? <ChevronUp className="w-5 h-5 text-violet-400" /> : <ChevronDown className="w-5 h-5 text-slate-500" />}
              </button>
              <div className={`px-6 text-slate-400 overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? "max-h-40 pb-5 opacity-100" : "max-h-0 opacity-0"}`}>{faq.answer}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================
   9. CTA BANNER (NEW)
   ========================================= */
function CTABanner() {
  return (
    <section className="py-20 px-6 bg-slate-950">
      <div className="max-w-6xl mx-auto relative">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-violet-900 to-indigo-900 px-8 py-16 md:px-16 md:py-20 text-center shadow-2xl border border-white/10">
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-fuchsia-500/20 rounded-full blur-3xl" />
          </div>
          <div className="relative z-10 space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-yellow-300" /><span>Limited Seats Available for New Batch</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight">Ready to Make Your <br className="hidden md:block" /><span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-white">Grandmaster Move?</span></h2>
            <p className="text-lg md:text-xl text-indigo-100 max-w-2xl mx-auto">Whether online or offline, start your journey with the best. Book your free assessment today.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link href="/book-demo">
                <Button size="lg" className="bg-white text-indigo-950 hover:bg-indigo-50 hover:from-white hover:to-white">Book Free Demo <ArrowRight className="ml-2 w-5 h-5" /></Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">Contact Support</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Simulate successful submission after delay
    setTimeout(() => {
      setSubmitStatus({
        type: "success",
        message:
          "Demo booking submitted successfully! We'll contact you within 24 hours via WhatsApp/Email to confirm your session.",
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        preferred_date: "",
        preferred_time: "",
        message: "",
      });

      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white selection:bg-violet-500/30">
      <Navigation />

      {/* Hero / Header Section */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-violet-900/20 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="relative z-10">
          <span className="inline-block py-1 px-3 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium tracking-wide mb-4">
            <Sparkles className="w-3 h-3 inline mr-2" /> Start Your Journey
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Book a Free <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">Demo Session</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Experience our world-class teaching methodology with a complimentary 30-minute session. 
            No commitment required—just bring your curiosity!
          </p>
        </div>
      </section>

      {/* Main Content: Split Layout */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* LEFT SIDE: Image + Benefits */}
          <div className="space-y-8">
            {/* 1. Large Feature Image */}
            <div className="relative rounded-3xl overflow-hidden border border-slate-700 shadow-2xl group">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10 opacity-60" />
              <div className="h-[400px] relative w-full">
                {/* Replace with your actual image */}
                <Image 
                  src="https://images.unsplash.com/photo-1586165368502-1bad197a6461?auto=format&fit=crop&q=80&w=800&h=600"
                  alt="Students learning"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="absolute bottom-6 left-6 z-20">
                <h3 className="text-2xl font-bold text-white mb-1">Interactive Learning</h3>
                <p className="text-slate-300 text-sm">See how we make complex concepts easy and fun.</p>
              </div>
            </div>

            {/* 2. Benefits Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
               <BenefitCard 
                  icon={<Trophy className="w-5 h-5 text-yellow-400" />}
                  title="Skill Assessment"
                  desc="We analyze your current level to build a custom roadmap."
               />
               <BenefitCard 
                  icon={<Users className="w-5 h-5 text-cyan-400" />}
                  title="Meet the Master"
                  desc="Direct interaction with our rated instructors."
               />
               <BenefitCard 
                  icon={<CheckCircle className="w-5 h-5 text-green-400" />}
                  title="No Obligation"
                  desc="100% free. Decide only after you experience the value."
               />
               <BenefitCard 
                  icon={<Clock className="w-5 h-5 text-violet-400" />}
                  title="Flexible Timing"
                  desc="Choose a slot that fits your busy schedule perfectly."
               />
            </div>
          </div>

          {/* RIGHT SIDE: Form */}
          <div className="relative">
             {/* Decorative Form Glow */}
             <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-2xl blur opacity-20" />
             
             <Card className="relative bg-slate-900/90 backdrop-blur-xl border-slate-700 shadow-2xl">
              <CardHeader>
                <CardTitle className="text-2xl text-white">
                  Schedule Now
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Fill out the form below. We usually respond within 2 hours.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {submitStatus && (
                  <div
                    className={`mb-6 p-4 rounded-xl flex items-start gap-3 border ${
                      submitStatus.type === "success"
                        ? "bg-green-500/10 border-green-500/30 text-green-400"
                        : "bg-red-500/10 border-red-500/30 text-red-400"
                    }`}
                  >
                    {submitStatus.type === "success" ? (
                      <CheckCircle className="h-5 w-5 mt-0.5 shrink-0" />
                    ) : (
                      <AlertCircle className="h-5 w-5 mt-0.5 shrink-0" />
                    )}
                    <span className="text-sm font-medium">{submitStatus.message}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-slate-300">
                        Full Name <span className="text-red-400">*</span>
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="bg-slate-950/50 border-slate-700 text-white placeholder:text-slate-600 focus:border-violet-500 focus:ring-violet-500/20"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-slate-300">
                        Email Address <span className="text-red-400">*</span>
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                        className="bg-slate-950/50 border-slate-700 text-white placeholder:text-slate-600 focus:border-violet-500 focus:ring-violet-500/20"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-slate-300">
                      Phone Number (WhatsApp preferred)
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+91 98765 43210"
                      className="bg-slate-950/50 border-slate-700 text-white placeholder:text-slate-600 focus:border-violet-500 focus:ring-violet-500/20"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="preferred_date" className="text-slate-300">
                        Preferred Date
                      </Label>
                      <Input
                        id="preferred_date"
                        name="preferred_date"
                        type="date"
                        value={formData.preferred_date}
                        onChange={handleInputChange}
                        className="bg-slate-950/50 border-slate-700 text-white placeholder:text-slate-600 focus:border-violet-500 focus:ring-violet-500/20"
                        min={new Date().toISOString().split("T")[0]}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="preferred_time" className="text-slate-300">
                        Preferred Time (IST)
                      </Label>
                      <select
                        id="preferred_time"
                        name="preferred_time"
                        value={formData.preferred_time}
                        onChange={handleInputChange}
                        className="w-full h-10 px-3 rounded-md text-sm bg-slate-950/50 border border-slate-700 text-white focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                      >
                        <option value="" className="bg-slate-900">Select a time</option>
                        {timeSlots.map((time) => (
                          <option key={time} value={time} className="bg-slate-900">
                            {time}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-slate-300">
                      Additional Information / Goals
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="I want to improve my opening strategy..."
                      rows={4}
                      className="bg-slate-950/50 border-slate-700 text-white placeholder:text-slate-600 focus:border-violet-500 focus:ring-violet-500/20 resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold py-6 rounded-xl shadow-lg transition-all duration-300"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        Submitting...
                      </span>
                    ) : (
                      "Confirm Booking"
                    )}
                  </Button>
                  <p className="text-xs text-center text-slate-500 mt-4">
                    By submitting, you agree to our privacy policy. We respect your data.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      <LocationSection/>
      <CTABanner/>

      <Footer />
    </main>
  );
}

// Helper Component for Benefit Cards
function BenefitCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
    return (
        <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 flex items-start gap-3 hover:bg-slate-900 transition-colors">
            <div className="mt-1 p-2 bg-slate-950 rounded-lg border border-slate-800 shrink-0">
                {icon}
            </div>
            <div>
                <h4 className="text-white font-semibold text-sm mb-1">{title}</h4>
                <p className="text-slate-400 text-xs leading-relaxed">{desc}</p>
            </div>
        </div>
    )
}