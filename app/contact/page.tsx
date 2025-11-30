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
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle,
  AlertCircle,
  MessageSquare,
  Sparkles
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    { type: "success" | "error"; message: string } | null
  >(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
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
        message: "Message sent successfully! We'll get back to you within 24 hours.",
      });

      setFormData({
        name: "",
        email: "",
        message: "",
      });

      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 selection:bg-violet-200 selection:text-violet-900">
      <Navigation />

      {/* =======================
          1. HERO SECTION
      ======================== */}
      <section className="relative pt-40 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden text-center">
        {/* Background Effects (Light Mode) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-violet-200/50 rounded-full blur-[100px] pointer-events-none mix-blend-multiply" />
        
        <div className="relative z-10 max-w-7xl mx-auto">
          <span className="inline-flex items-center py-1.5 px-4 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-700 text-sm font-semibold tracking-wide mb-6 shadow-sm">
            <MessageSquare className="w-3.5 h-3.5 inline mr-2 fill-cyan-700" /> Get In Touch
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight text-slate-900">
            Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-cyan-600">Us</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-medium">
            Have questions about our courses or need guidance? 
            We are here to help you start your journey in the <strong>Aditya Chess Academy</strong>.
          </p>
        </div>
      </section>

      {/* =======================
          2. CONTACT GRID
      ======================== */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          
          {/* LEFT: Contact Information */}
          <div className="space-y-10">
            <div>
                <h2 className="text-3xl font-bold mb-4 text-slate-900">Let's Chat</h2>
                <p className="text-slate-600 text-lg leading-relaxed font-medium">
                Whether you're a beginner looking to learn the basics or an
                experienced player seeking to improve, we're here to help.
                </p>
            </div>

            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-200 hover:border-violet-200 hover:shadow-lg hover:shadow-slate-200/50 transition-all group">
                <div className="p-3 bg-violet-50 rounded-xl shrink-0 border border-violet-100 group-hover:scale-110 transition-transform">
                  <MapPin className="h-6 w-6 text-violet-600" />
                </div>
                <div>
                  <h3 className="text-slate-900 font-bold mb-1 text-lg">Visit Us</h3>
                  <p className="text-slate-600 leading-relaxed font-medium text-sm">
                    Address
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-200 hover:border-cyan-200 hover:shadow-lg hover:shadow-slate-200/50 transition-all group">
                <div className="p-3 bg-cyan-50 rounded-xl shrink-0 border border-cyan-100 group-hover:scale-110 transition-transform">
                  <Phone className="h-6 w-6 text-cyan-600" />
                </div>
                <div>
                  <h3 className="text-slate-900 font-bold mb-1 text-lg">Call Us</h3>
                  <p className="text-slate-600 font-medium">+91-7XXXXXXXX</p>
                  <p className="text-xs text-slate-500 mt-1 font-semibold">Mon-Sat from 9am to 9pm</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-200 hover:border-fuchsia-200 hover:shadow-lg hover:shadow-slate-200/50 transition-all group">
                <div className="p-3 bg-fuchsia-50 rounded-xl shrink-0 border border-fuchsia-100 group-hover:scale-110 transition-transform">
                  <Mail className="h-6 w-6 text-fuchsia-600" />
                </div>
                <div>
                  <h3 className="text-slate-900 font-bold mb-1 text-lg">Email Us</h3>
                  <p className="text-slate-600 font-medium break-all">adityachesssacademy@gmail.com</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-200 hover:border-amber-200 hover:shadow-lg hover:shadow-slate-200/50 transition-all group">
                <div className="p-3 bg-amber-50 rounded-xl shrink-0 border border-amber-100 group-hover:scale-110 transition-transform">
                  <Clock className="h-6 w-6 text-amber-500" />
                </div>
                <div>
                  <h3 className="text-slate-900 font-bold mb-1 text-lg">Working Hours</h3>
                  <div className="text-slate-600 space-y-1 text-sm font-medium">
                    <p>Mon - Fri: 9:00 AM - 9:00 PM</p>
                    <p>Saturday: 10:00 AM - 6:00 PM</p>
                    <p>Sunday: 12:00 PM - 5:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Contact Form */}
          <div className="relative">
             {/* Glow Effect (Light Mode) */}
             <div className="absolute -inset-1 bg-gradient-to-r from-violet-200 to-cyan-200 rounded-[2rem] blur opacity-60" />
             
            <Card className="relative bg-white/90 backdrop-blur-xl border-slate-200 shadow-xl rounded-[2rem]">
              <CardHeader>
                <CardTitle className="text-2xl text-slate-900 font-bold">Send a Message</CardTitle>
                <CardDescription className="text-slate-500 font-medium">
                  Fill out the form below and we'll get back to you asap.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {submitStatus && (
                  <div
                    className={`mb-6 p-4 rounded-xl flex items-center gap-3 border ${
                      submitStatus.type === "success"
                        ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                        : "bg-red-50 border-red-200 text-red-700"
                    }`}
                  >
                    {submitStatus.type === "success" ? (
                      <CheckCircle className="h-5 w-5 shrink-0" />
                    ) : (
                      <AlertCircle className="h-5 w-5 shrink-0" />
                    )}
                    <span className="text-sm font-semibold">{submitStatus.message}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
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
                      className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:ring-violet-500/20 rounded-xl"
                      placeholder="John Doe"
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
                      className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:ring-violet-500/20 rounded-xl"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-slate-700 font-semibold">
                      Message <span className="text-red-500">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:ring-violet-500/20 min-h-[150px] rounded-xl resize-none"
                      placeholder="Tell us how we can help you..."
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-slate-900 hover:bg-violet-700 text-white font-bold py-6 rounded-xl shadow-lg shadow-slate-900/10 transition-all duration-300"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </span>
                    ) : (
                      "Send Message"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* =======================
          3. MAP SECTION (Light Mode)
      ======================== */}
      <section className="py-0 border-t border-slate-200 relative">
        <div className="w-full h-[450px] relative bg-slate-100">
            {/* Standard Map Look */}
            <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.598245413278!2d78.4601046150832!3d17.41460998806697!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb974c00000001%3A0x1234567890abcdef!2sIndira%20Nagar%2C%20Khairtabad%2C%20Hyderabad%2C%20Telangana%20500004%2C%20India!5e0!3m2!1sen!2sus!4v1698765432100!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Location Map"
                className="absolute inset-0 grayscale opacity-90 hover:grayscale-0 transition-all duration-500"
            ></iframe>
            
            {/* Gradient Overlay to blend map edges (White to Transparent) */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-slate-50 pointer-events-none opacity-40" />
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                <div className="bg-white/95 backdrop-blur-md px-6 py-3 rounded-full border border-slate-200 shadow-xl flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-red-500 fill-red-500 animate-bounce" />
                    <span className="text-slate-900 font-bold">Aditya Chess Academy HQ</span>
                </div>
            </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}