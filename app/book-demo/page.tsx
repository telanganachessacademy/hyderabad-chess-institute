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
import { 
  Calendar, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  Sparkles, 
  Trophy, 
  Users, 
  MapPin, 
  Phone, 
  Navigation as NavIcon,
  ChevronUp,
  ChevronDown,
  ArrowRight,
  Map
} from "lucide-react";
import Image from "next/image";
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

  /* =========================================
     LOCATION SECTION (Light Theme)
     ========================================= */
  function LocationSection() {
    return (
      <section className="py-0 md:py-12 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 bg-white rounded-none md:rounded-[2rem] overflow-hidden border-y md:border border-slate-200 shadow-xl shadow-slate-200/50">
            <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Visit Our Universe</h2>
                <p className="text-slate-600 text-lg">Experience our state-of-the-art chess labs and creative studios in person.</p>
              </div>
              <div className="space-y-6">
                {/* Branch 1 */}
                <div className="flex gap-4 group">
                  <div className="mt-1 p-2.5 bg-violet-50 rounded-xl h-fit border border-violet-100 group-hover:scale-110 transition-transform">
                    <MapPin className="w-6 h-6 text-violet-600" />
                  </div>
                  <div>
                    <h3 className="text-slate-900 font-bold text-lg">Kukatpally Branch</h3>
                    <p className="text-slate-600 text-sm leading-relaxed mt-1 font-medium">Plot No. 123, Above Axis Bank,<br />KPHB Colony, Hyderabad, Telangana 500072</p>
                  </div>
                </div>
                {/* Branch 2 */}
                <div className="flex gap-4 group">
                  <div className="mt-1 p-2.5 bg-cyan-50 rounded-xl h-fit border border-cyan-100 group-hover:scale-110 transition-transform">
                    <MapPin className="w-6 h-6 text-cyan-600" />
                  </div>
                  <div>
                    <h3 className="text-slate-900 font-bold text-lg">Miyapur Branch</h3>
                    <p className="text-slate-600 text-sm leading-relaxed mt-1 font-medium">Suite 404, Galaxy Towers,<br />Miyapur Main Road, Hyderabad, Telangana 500049</p>
                  </div>
                </div>
                {/* Hours */}
                <div className="flex gap-4 pt-6 border-t border-slate-100">
                  <div className="mt-1"><Clock className="w-5 h-5 text-slate-400" /></div>
                  <div>
                    <h3 className="text-slate-700 font-semibold text-sm">Opening Hours</h3>
                    <p className="text-slate-500 text-sm mt-1">Mon - Sat: 10:00 AM - 8:00 PM <br />Sun: 10:00 AM - 1:00 PM</p>
                  </div>
                </div>
              </div>
              <div className="flex gap-4">
                <Button className="bg-slate-900 hover:bg-violet-700 text-white"><NavIcon className="w-4 h-4 mr-2" /> Get Directions</Button>
                <Button variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-100"><Phone className="w-4 h-4 mr-2" /> Call Us</Button>
              </div>
            </div>
            {/* Map Container */}
            <div className="relative h-[400px] lg:h-auto min-h-[400px] w-full bg-slate-100">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.123456!2d78.38!3d17.48!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sKukatpally%2C%20Hyderabad!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin" 
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen={true} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 grayscale opacity-90 hover:grayscale-0 transition-all duration-500" title="Google Map Location"
              />
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* =========================================
     FAQ SECTION (Light Theme)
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
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className={`rounded-2xl border transition-all duration-300 overflow-hidden ${openIndex === index ? "bg-white border-violet-200 shadow-lg shadow-violet-100" : "bg-slate-50 border-transparent hover:bg-slate-100"}`}>
                <button className="w-full px-6 py-5 text-left flex items-center justify-between" onClick={() => setOpenIndex(openIndex === index ? null : index)}>
                  <span className={`font-semibold text-lg ${openIndex === index ? "text-violet-700" : "text-slate-700"}`}>{faq.question}</span>
                  {openIndex === index ? <ChevronUp className="w-5 h-5 text-violet-600" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                </button>
                <div className={`px-6 text-slate-600 font-medium overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? "max-h-40 pb-5 opacity-100" : "max-h-0 opacity-0"}`}>{faq.answer}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* =========================================
     CTA BANNER (Light Theme)
     ========================================= */
  function CTABanner() {
    return (
      <section className="py-20 px-6 bg-slate-50 border-t border-slate-200">
        <div className="max-w-6xl mx-auto relative">
          <div className="relative rounded-[2.5rem] overflow-hidden bg-gradient-to-r from-violet-600 to-indigo-600 px-8 py-16 md:px-16 md:py-20 text-center shadow-2xl shadow-violet-200">
            {/* Background Pattern */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
              <div className="absolute -top-24 -left-24 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-cyan-400/20 rounded-full blur-3xl" />
            </div>
            
            <div className="relative z-10 space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-sm font-semibold backdrop-blur-md shadow-sm">
                <Sparkles className="w-4 h-4 text-yellow-300 fill-yellow-300" /><span>Limited Seats Available</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight">
                Ready to Make Your <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 to-white drop-shadow-sm">Grandmaster Move?</span>
              </h2>
              <p className="text-lg md:text-xl text-indigo-50 max-w-2xl mx-auto font-medium">Whether online or offline, start your journey with the best. Book your free assessment today.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Link href="/book-demo">
                  <Button size="lg" className="bg-white text-indigo-700 hover:bg-indigo-50 font-bold shadow-lg">Book Free Demo <ArrowRight className="ml-2 w-5 h-5" /></Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm">Contact Support</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* =========================================
     MAIN PAGE LOGIC
     ========================================= */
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
    <main className="min-h-screen bg-slate-50 text-slate-900 selection:bg-violet-200 selection:text-violet-900">
      <Navigation />

      {/* Hero / Header Section */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-violet-200/50 rounded-full blur-[100px] pointer-events-none mix-blend-multiply" />
        
        <div className="relative z-10">
          <span className="inline-block py-1.5 px-4 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-700 text-sm font-semibold tracking-wide mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 inline mr-2 fill-cyan-700" /> Start Your Journey
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-slate-900">
            Book a Free <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-fuchsia-600">Demo Session</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">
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
            <div className="relative rounded-[2rem] overflow-hidden border border-slate-200 shadow-2xl shadow-slate-200/50 group">
              {/* Overlay gradient for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent z-10" />
              <div className="h-[400px] relative w-full">
                <Image 
                  src="https://images.unsplash.com/photo-1586165368502-1bad197a6461?auto=format&fit=crop&q=80&w=800&h=600"
                  alt="Students learning"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="absolute bottom-6 left-6 z-20">
                <h3 className="text-2xl font-bold text-white mb-1 drop-shadow-md">Interactive Learning</h3>
                <p className="text-slate-200 text-sm font-medium drop-shadow-md">See how we make complex concepts easy and fun.</p>
              </div>
            </div>

            {/* 2. Benefits Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
               <BenefitCard 
                  icon={<Trophy className="w-5 h-5 text-amber-500" />}
                  title="Skill Assessment"
                  desc="We analyze your current level to build a custom roadmap."
               />
               <BenefitCard 
                  icon={<Users className="w-5 h-5 text-cyan-600" />}
                  title="Meet the Master"
                  desc="Direct interaction with our rated instructors."
               />
               <BenefitCard 
                  icon={<CheckCircle className="w-5 h-5 text-emerald-500" />}
                  title="No Obligation"
                  desc="100% free. Decide only after you experience the value."
               />
               <BenefitCard 
                  icon={<Clock className="w-5 h-5 text-violet-600" />}
                  title="Flexible Timing"
                  desc="Choose a slot that fits your busy schedule perfectly."
               />
            </div>
          </div>

          {/* RIGHT SIDE: Form */}
          <div className="relative">
             {/* Decorative Form Glow */}
             <div className="absolute -inset-1 bg-gradient-to-r from-violet-200 to-cyan-200 rounded-[2rem] blur opacity-50" />
             
             <Card className="relative bg-white/90 backdrop-blur-xl border-slate-200 shadow-xl rounded-[2rem]">
              <CardHeader>
                <CardTitle className="text-2xl text-slate-900 font-bold">
                  Schedule Now
                </CardTitle>
                <CardDescription className="text-slate-500 font-medium">
                  Fill out the form below. We usually respond within 2 hours.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {submitStatus && (
                  <div
                    className={`mb-6 p-4 rounded-xl flex items-start gap-3 border ${
                      submitStatus.type === "success"
                        ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                        : "bg-red-50 border-red-200 text-red-700"
                    }`}
                  >
                    {submitStatus.type === "success" ? (
                      <CheckCircle className="h-5 w-5 mt-0.5 shrink-0" />
                    ) : (
                      <AlertCircle className="h-5 w-5 mt-0.5 shrink-0" />
                    )}
                    <span className="text-sm font-semibold">{submitStatus.message}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-slate-700 font-semibold">
                        Full Name <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:ring-violet-500/20 rounded-xl"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-slate-700 font-semibold">
                        Email Address <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                        className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:ring-violet-500/20 rounded-xl"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-slate-700 font-semibold">
                      Phone Number (WhatsApp preferred)
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+91 98765 43210"
                      className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:ring-violet-500/20 rounded-xl"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="preferred_date" className="text-slate-700 font-semibold">
                        Preferred Date
                      </Label>
                      <Input
                        id="preferred_date"
                        name="preferred_date"
                        type="date"
                        value={formData.preferred_date}
                        onChange={handleInputChange}
                        className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:ring-violet-500/20 rounded-xl"
                        min={new Date().toISOString().split("T")[0]}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="preferred_time" className="text-slate-700 font-semibold">
                        Preferred Time (IST)
                      </Label>
                      <select
                        id="preferred_time"
                        name="preferred_time"
                        value={formData.preferred_time}
                        onChange={handleInputChange}
                        className="w-full h-10 px-3 rounded-xl text-sm bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                      >
                        <option value="" className="text-slate-500">Select a time</option>
                        {timeSlots.map((time) => (
                          <option key={time} value={time} className="text-slate-900">
                            {time}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-slate-700 font-semibold">
                      Additional Information / Goals
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="I want to improve my opening strategy..."
                      rows={4}
                      className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:ring-violet-500/20 resize-none rounded-xl"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-slate-900 hover:bg-violet-700 text-white font-bold py-6 rounded-xl shadow-lg shadow-slate-900/20 transition-all duration-300"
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
      <FAQSection />
      <CTABanner/>

      <Footer />
    </main>
  );
}

// Helper Component for Benefit Cards (Light Theme)
function BenefitCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
    return (
        <div className="p-4 rounded-2xl bg-white border border-slate-200 flex items-start gap-3 hover:border-violet-200 hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-300 group">
            <div className="mt-1 p-2.5 bg-slate-50 rounded-xl border border-slate-100 shrink-0 group-hover:bg-white transition-colors">
                {icon}
            </div>
            <div>
                <h4 className="text-slate-900 font-bold text-sm mb-1">{title}</h4>
                <p className="text-slate-600 text-xs leading-relaxed font-medium">{desc}</p>
            </div>
        </div>
    )
}