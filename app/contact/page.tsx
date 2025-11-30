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
  Sparkles,
  MessageSquare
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
    <main className="min-h-screen bg-slate-950 text-white selection:bg-violet-500/30">
      <Navigation />

      {/* =======================
          1. HERO SECTION
      ======================== */}
      <section className="relative pt-40 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden text-center">
        {/* Background Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-violet-900/20 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="relative z-10 max-w-7xl mx-auto">
          <span className="inline-block py-1 px-3 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium tracking-wide mb-6">
            <MessageSquare className="w-3 h-3 inline mr-2" /> Get In Touch
          </span>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
            Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">Us</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Have questions about our courses or need guidance? 
            We are here to help you start your journey in the Universe.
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
                <h2 className="text-3xl font-bold mb-4 text-white">Let's Chat</h2>
                <p className="text-slate-400 text-lg leading-relaxed">
                Whether you're a beginner looking to learn the basics or an
                experienced player seeking to improve, we're here to help.
                </p>
            </div>

            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-violet-500/30 transition-colors">
                <div className="p-3 bg-violet-500/10 rounded-xl shrink-0">
                  <MapPin className="h-6 w-6 text-violet-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1 text-lg">Visit Us</h3>
                  <p className="text-slate-400 leading-relaxed">
                    H No 6, 1-360/2, near Bada Ganesh,<br/> 
                    Indira Nagar, Khairtabad,<br/> 
                    Hyderabad, Telangana 500004
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-cyan-500/30 transition-colors">
                <div className="p-3 bg-cyan-500/10 rounded-xl shrink-0">
                  <Phone className="h-6 w-6 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1 text-lg">Call Us</h3>
                  <p className="text-slate-400">+91-7893517552</p>
                  <p className="text-xs text-slate-500 mt-1">Mon-Sat from 9am to 9pm</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-fuchsia-500/30 transition-colors">
                <div className="p-3 bg-fuchsia-500/10 rounded-xl shrink-0">
                  <Mail className="h-6 w-6 text-fuchsia-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1 text-lg">Email Us</h3>
                  <p className="text-slate-400 break-all">rajkumarchessmaster@gmail.com</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-yellow-500/30 transition-colors">
                <div className="p-3 bg-yellow-500/10 rounded-xl shrink-0">
                  <Clock className="h-6 w-6 text-yellow-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1 text-lg">Working Hours</h3>
                  <div className="text-slate-400 space-y-1 text-sm">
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
             {/* Glow Effect */}
             <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-2xl blur opacity-20" />
             
            <Card className="relative bg-slate-900/90 backdrop-blur-xl border-slate-700 shadow-2xl">
              <CardHeader>
                <CardTitle className="text-2xl text-white">Send a Message</CardTitle>
                <CardDescription className="text-slate-400">
                  Fill out the form below and we'll get back to you asap.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {submitStatus && (
                  <div
                    className={`mb-6 p-4 rounded-xl flex items-center gap-3 border ${
                      submitStatus.type === "success"
                        ? "bg-green-500/10 border-green-500/30 text-green-400"
                        : "bg-red-500/10 border-red-500/30 text-red-400"
                    }`}
                  >
                    {submitStatus.type === "success" ? (
                      <CheckCircle className="h-5 w-5" />
                    ) : (
                      <AlertCircle className="h-5 w-5" />
                    )}
                    <span>{submitStatus.message}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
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
                      className="bg-slate-950/50 border-slate-700 text-white placeholder:text-slate-600 focus:border-violet-500 focus:ring-violet-500/20"
                      placeholder="John Doe"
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
                      className="bg-slate-950/50 border-slate-700 text-white placeholder:text-slate-600 focus:border-violet-500 focus:ring-violet-500/20"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-slate-300">
                      Message <span className="text-red-400">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      className="bg-slate-950/50 border-slate-700 text-white placeholder:text-slate-600 focus:border-violet-500 focus:ring-violet-500/20 min-h-[150px]"
                      placeholder="Tell us how we can help you..."
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold py-6 rounded-xl shadow-lg transition-all duration-300"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* =======================
          3. MAP SECTION
      ======================== */}
      <section className="py-0 border-t border-slate-800 relative">
        <div className="w-full h-[450px] relative bg-slate-900">
            {/* Map Filter Overlay for Dark Mode Effect */}
            <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.598245413278!2d78.4601046150832!3d17.41460998806697!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb974c00000001%3A0x1234567890abcdef!2sIndira%20Nagar%2C%20Khairtabad%2C%20Hyderabad%2C%20Telangana%20500004%2C%20India!5e0!3m2!1sen!2sus!4v1698765432100!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(100%) invert(92%) hue-rotate(180deg)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Location Map"
                className="absolute inset-0"
            ></iframe>
            
            {/* Gradient Overlay to blend map edges */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950 pointer-events-none opacity-50" />
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                <div className="bg-slate-900/90 backdrop-blur-md px-6 py-3 rounded-full border border-slate-700 shadow-xl flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-red-500 animate-bounce" />
                    <span className="text-white font-bold">Pravins Universe HQ</span>
                </div>
            </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}