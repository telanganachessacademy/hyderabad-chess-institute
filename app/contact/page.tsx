"use client";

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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle,
  MessageSquare,
  Send,
  HelpCircle,
  Loader2
} from "lucide-react";

export default function ContactPage() {
  // 1. State Management (From Code B)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    inquiryType: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // 2. Data Lists (From Code B)
  const inquiryTypes = [
    "General Information",
    "Course Enrollment",
    "Private Coaching",
    "Tournament Registration",
    "Workshop Booking",
    "Partnership Inquiry",
    "Media & Press",
    "Other",
  ];

  const faqs = [
    { question: "What age groups do you accept?", answer: "We welcome all ages from 4 and up." },
    { question: "Do you offer trial classes?", answer: "Yes, free trial classes available." },
    { question: "What are your class timings?", answer: "Classes scheduled morning, afternoon, evening daily." },
    { question: "Do you provide online coaching?", answer: "Yes, with interactive tools and personalized sessions." },
  ];

  // 3. Handlers (From Code B)
  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch("https://formspree.io/f/xldwygeq", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        setIsSubmitted(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
          inquiryType: "",
        });
        // Reset success message after 5 seconds
        setTimeout(() => {
            setIsSubmitted(false);
            setIsSubmitting(false);
        }, 5000);
      } else {
        alert("Error sending message. Please try again.");
        setIsSubmitting(false);
      }
    } catch (error) {
      alert("Error sending message.");
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 selection:bg-violet-200 selection:text-violet-900">
      <Navigation />

      {/* =======================
          1. HERO SECTION
      ======================== */}
      <section className="relative pt-40 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden text-center">
        {/* Background Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-violet-200/50 rounded-full blur-[100px] pointer-events-none mix-blend-multiply" />
        
        <div className="relative z-10 max-w-7xl mx-auto">
          <span className="inline-flex items-center py-1.5 px-4 rounded-full bg-cyan-50 border border-cyan-100 text-[#2B6CB0] text-sm font-semibold tracking-wide mb-6 shadow-sm">
            <MessageSquare className="w-3.5 h-3.5 inline mr-2 fill-[#2B6CB0]" /> Get In Touch
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight text-slate-900">
            Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2B6CB0] to-purple-600">Us</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-medium">
            Ready to start your chess journey? We're here to help every step of the way.
          </p>
        </div>
      </section>

      {/* =======================
          2. CONTACT GRID
      ======================== */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          
          {/* LEFT: Contact Information (Data from Code B, Style from Code A) */}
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
                    11-13-75 Road No 2, Alkapuri, Kothapet,<br/>
                    Hyderabad-500035, Above Pragathi Model School
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-200 hover:border-cyan-200 hover:shadow-lg hover:shadow-slate-200/50 transition-all group">
                <div className="p-3 bg-cyan-50 rounded-xl shrink-0 border border-cyan-100 group-hover:scale-110 transition-transform">
                  <Phone className="h-6 w-6 text-[#2B6CB0]" />
                </div>
                <div>
                  <h3 className="text-slate-900 font-bold mb-1 text-lg">Call Us</h3>
                  <p className="text-slate-600 font-medium">+91-9864646481</p>
                  <p className="text-xs text-slate-500 mt-1 font-semibold">WhatsApp Available</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-200 hover:border-fuchsia-200 hover:shadow-lg hover:shadow-slate-200/50 transition-all group">
                <div className="p-3 bg-fuchsia-50 rounded-xl shrink-0 border border-fuchsia-100 group-hover:scale-110 transition-transform">
                  <Mail className="h-6 w-6 text-fuchsia-600" />
                </div>
                <div>
                  <h3 className="text-slate-900 font-bold mb-1 text-lg">Email Us</h3>
                  <p className="text-slate-600 font-medium break-all">hyderabadchessinstitute@gmail.com</p>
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
                    <p>Mon - Sun: 10:00 AM - 8:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Contact Form (Logic from Code B, UI from Code A) */}
          <div className="relative">
             {/* Glow Effect */}
             <div className="absolute -inset-1 bg-gradient-to-r from-violet-200 to-cyan-200 rounded-[2rem] blur opacity-60" />
             
            <Card className="relative bg-white/95 backdrop-blur-xl border-slate-200 shadow-xl rounded-[2rem]">
              <CardHeader>
                <CardTitle className="text-2xl text-slate-900 font-bold">Send a Message</CardTitle>
                <CardDescription className="text-slate-500 font-medium">
                  Fill out the form below and we'll get back to you asap.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isSubmitted ? (
                   <div className="text-center py-10">
                     <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-8 h-8 text-emerald-600" />
                     </div>
                     <h3 className="text-xl font-bold text-slate-900 mb-2">Message Sent!</h3>
                     <p className="text-slate-600">Thank you for contacting us. We'll get back to you shortly.</p>
                     <Button 
                        variant="outline" 
                        className="mt-6"
                        onClick={() => setIsSubmitted(false)}
                     >
                        Send Another Message
                     </Button>
                   </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="name" className="text-slate-700 font-semibold text-xs uppercase tracking-wide">Full Name *</Label>
                            <Input
                                id="name"
                                value={formData.name}
                                onChange={(e) => handleInputChange("name", e.target.value)}
                                required
                                className="bg-slate-50 border-slate-200 focus:border-[#2B6CB0] focus:ring-[#2B6CB0]/20 rounded-xl"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-slate-700 font-semibold text-xs uppercase tracking-wide">Email *</Label>
                            <Input
                                id="email"
                                type="email"
                                value={formData.email}
                                onChange={(e) => handleInputChange("email", e.target.value)}
                                required
                                className="bg-slate-50 border-slate-200 focus:border-[#2B6CB0] focus:ring-[#2B6CB0]/20 rounded-xl"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="phone" className="text-slate-700 font-semibold text-xs uppercase tracking-wide">Phone</Label>
                            <Input
                                id="phone"
                                value={formData.phone}
                                onChange={(e) => handleInputChange("phone", e.target.value)}
                                className="bg-slate-50 border-slate-200 focus:border-[#2B6CB0] focus:ring-[#2B6CB0]/20 rounded-xl"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="inquiryType" className="text-slate-700 font-semibold text-xs uppercase tracking-wide">Inquiry Type *</Label>
                            <Select
                                value={formData.inquiryType}
                                onValueChange={(value) => handleInputChange("inquiryType", value)}
                            >
                                <SelectTrigger className="bg-slate-50 border-slate-200 focus:border-[#2B6CB0] focus:ring-[#2B6CB0]/20 rounded-xl">
                                    <SelectValue placeholder="Select Type" />
                                </SelectTrigger>
                                <SelectContent>
                                    {inquiryTypes.map((type, i) => (
                                        <SelectItem key={i} value={type}>{type}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="subject" className="text-slate-700 font-semibold text-xs uppercase tracking-wide">Subject *</Label>
                        <Input
                            id="subject"
                            value={formData.subject}
                            onChange={(e) => handleInputChange("subject", e.target.value)}
                            required
                            className="bg-slate-50 border-slate-200 focus:border-[#2B6CB0] focus:ring-[#2B6CB0]/20 rounded-xl"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="message" className="text-slate-700 font-semibold text-xs uppercase tracking-wide">Message *</Label>
                        <Textarea
                            id="message"
                            value={formData.message}
                            onChange={(e) => handleInputChange("message", e.target.value)}
                            required
                            className="bg-slate-50 border-slate-200 focus:border-[#2B6CB0] focus:ring-[#2B6CB0]/20 min-h-[120px] rounded-xl resize-none"
                        />
                    </div>

                    <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-slate-900 hover:bg-[#2B6CB0] text-white font-bold py-6 rounded-xl shadow-lg shadow-slate-900/10 transition-all duration-300"
                    >
                        {isSubmitting ? (
                            <span className="flex items-center gap-2">
                                <Loader2 className="w-4 h-4 animate-spin" /> Sending...
                            </span>
                        ) : (
                            <span className="flex items-center gap-2">
                                Send Message <Send className="w-4 h-4" />
                            </span>
                        )}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* =======================
          3. FAQ SECTION (From Code B, Styled)
      ======================== */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
                <h2 className="text-3xl font-extrabold text-slate-900">Frequently Asked Questions</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
                {faqs.map((faq, i) => (
                    <Card key={i} className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                            <h3 className="font-bold text-slate-900 flex items-start gap-3 mb-2">
                                <HelpCircle className="w-5 h-5 text-[#2B6CB0] shrink-0 mt-0.5" />
                                {faq.question}
                            </h3>
                            <p className="text-slate-600 text-sm pl-8">
                                {faq.answer}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
      </section>

      {/* =======================
          4. MAP SECTION
      ======================== */}
      <section className="py-0 relative">
        <div className="w-full h-[450px] relative bg-slate-100">
            {/* Embedded Google Map from Code B */}
            <iframe
                title="Bharat Chess Academy Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.8902674607427!2d78.50310917499912!3d17.322055904365462!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9992786f1711%3A0xc2a03126f2eff5c4!2s11-13-75%20Road%20No%202%2C%20Alkapuri%2C%20Kothapet%2C%20Hyderabad%2C%20Telangana%20500035!5e0!3m2!1sen!2sin!4v1694871600000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 grayscale opacity-90 hover:grayscale-0 transition-all duration-500"
            ></iframe>
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-slate-50 pointer-events-none opacity-40" />
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                <div className="bg-white/95 backdrop-blur-md px-6 py-3 rounded-full border border-slate-200 shadow-xl flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-red-500 fill-red-500 animate-bounce" />
                    <span className="text-slate-900 font-bold">Bharat Chess Academy HQ</span>
                </div>
            </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}