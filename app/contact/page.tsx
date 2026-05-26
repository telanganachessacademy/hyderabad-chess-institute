"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser"; // Ensure you've run: npm install @emailjs/browser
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

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // FIXED CREDENTIALS
    const SERVICE_ID = "service_277ip99"; 
    const TEMPLATE_ID = "template_s9g6lti";
    const PUBLIC_KEY = "TSfE8gYMWCMjb7G4h";

    // PROTECTING YOUR FIXED STRUCTURE:
    // Bundling Site Source and Category into the message body
    const customizedMessage = `
SOURCE: Hyderabad Chess Institute
INQUIRY TYPE: ${formData.inquiryType}
------------------------------------------
MESSAGE:
${formData.message}
    `;

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      phone: formData.phone,
      subject: formData.subject || `Tactical Inquiry: ${formData.inquiryType}`,
      inquiry_type: formData.inquiryType,
      message: customizedMessage,
    };

    try {
      const result = await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
      if (result.status === 200) {
        setIsSubmitted(true);
        setFormData({ name: "", email: "", phone: "", subject: "", message: "", inquiryType: "" });
        setTimeout(() => setIsSubmitted(false), 5000);
      }
    } catch (error) {
      console.error("EmailJS Error:", error);
      alert("Error transmitting message. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 selection:bg-violet-200 selection:text-violet-900">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-40 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-violet-200/50 rounded-full blur-[100px] pointer-events-none mix-blend-multiply" />
        
        <div className="relative z-10 max-w-7xl mx-auto">
          <span className="inline-flex items-center py-1.5 px-4 rounded-full bg-cyan-50 border border-cyan-100 text-[#2B6CB0] text-sm font-semibold tracking-wide mb-6 shadow-sm">
            <MessageSquare className="w-3.5 h-3.5 inline mr-2 fill-[#2B6CB0]" /> Connect With Us
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tighter text-slate-900">
            Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2B6CB0] to-purple-600 uppercase italic">Institue.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-medium">
            Ready to start your chess journey? Our administration team is here to guide you through enrollment and scheduling.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          
          <div className="space-y-10">
            <div>
                <h2 className="text-3xl font-black mb-4 text-slate-900 uppercase italic">How to reach us</h2>
                <p className="text-slate-600 text-lg leading-relaxed font-medium">
                Visit our campus or connect via digital channels for immediate assistance regarding admissions and tournament entries.
                </p>
            </div>

            <div className="space-y-6">
              {[
                { icon: MapPin, title: "Visit Us", content: "Road No 2, Alkapuri, Kothapet, Hyderabad-500035", color: "violet" },
                { icon: Phone, title: "Call Us", content: "+91-9864646481", color: "cyan", sub: "WhatsApp Available" },
                { icon: Mail, title: "Email Us", content: "hyderabadchessinstitute@gmail.com", color: "fuchsia" },
                { icon: Clock, title: "Working Hours", content: "Mon - Sun: 10:00 AM - 8:00 PM", color: "amber" },
              ].map((item, idx) => (
                <div key={idx} className={`flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-200 transition-all group`}>
                  <div className={`p-3 rounded-xl shrink-0 border group-hover:scale-110 transition-transform`}>
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-slate-900 font-bold mb-1 text-lg">{item.title}</h3>
                    <p className="text-slate-600 leading-relaxed font-medium text-sm">{item.content}</p>
                    {item.sub && <p className="text-xs text-slate-500 mt-1 font-semibold">{item.sub}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
             <div className="absolute -inset-1 bg-gradient-to-r from-violet-200 to-cyan-200 rounded-[2rem] blur opacity-60" />
             
            <Card className="relative bg-white/95 backdrop-blur-xl border-slate-200 shadow-xl rounded-[2rem] overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-[#2B6CB0] to-purple-600" />
              <CardHeader>
                <CardTitle className="text-2xl text-slate-900 font-bold uppercase italic">Send a Message</CardTitle>
                <CardDescription className="text-slate-500 font-medium">
                  We typically respond to all inquiries within 24 business hours.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isSubmitted ? (
                   <div className="text-center py-10 animate-in fade-in zoom-in duration-500">
                     <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-8 h-8 text-emerald-600" />
                     </div>
                     <h3 className="text-2xl font-black text-slate-900 mb-2 uppercase">Message Delivered</h3>
                     <p className="text-slate-600 font-medium">Thank you for reaching out. A grandmaster or staff member will contact you soon.</p>
                   </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label className="text-slate-400 font-black text-[10px] uppercase tracking-widest ml-1">Full Name *</Label>
                            <Input
                                disabled={isSubmitting}
                                value={formData.name}
                                onChange={(e) => handleInputChange("name", e.target.value)}
                                required
                                className="bg-slate-50 border-slate-200 focus:border-[#2B6CB0] rounded-xl h-12 font-bold"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-slate-400 font-black text-[10px] uppercase tracking-widest ml-1">Email *</Label>
                            <Input
                                disabled={isSubmitting}
                                type="email"
                                value={formData.email}
                                onChange={(e) => handleInputChange("email", e.target.value)}
                                required
                                className="bg-slate-50 border-slate-200 focus:border-[#2B6CB0] rounded-xl h-12 font-bold"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label className="text-slate-400 font-black text-[10px] uppercase tracking-widest ml-1">Phone</Label>
                            <Input
                                disabled={isSubmitting}
                                value={formData.phone}
                                onChange={(e) => handleInputChange("phone", e.target.value)}
                                className="bg-slate-50 border-slate-200 focus:border-[#2B6CB0] rounded-xl h-12 font-bold"
                                placeholder="+91"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-slate-400 font-black text-[10px] uppercase tracking-widest ml-1">Inquiry Type *</Label>
                            <Select
                                disabled={isSubmitting}
                                value={formData.inquiryType}
                                onValueChange={(value) => handleInputChange("inquiryType", value)}
                            >
                                <SelectTrigger className="bg-slate-50 border-slate-200 rounded-xl h-12 font-bold">
                                    <SelectValue placeholder="Select Type" />
                                </SelectTrigger>
                                <SelectContent>
                                    {inquiryTypes.map((type, i) => (
                                        <SelectItem key={i} value={type} className="font-bold text-xs uppercase tracking-wide">{type}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label className="text-slate-400 font-black text-[10px] uppercase tracking-widest ml-1">Subject *</Label>
                        <Input
                            disabled={isSubmitting}
                            value={formData.subject}
                            onChange={(e) => handleInputChange("subject", e.target.value)}
                            required
                            className="bg-slate-50 border-slate-200 focus:border-[#2B6CB0] rounded-xl h-12 font-bold"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label className="text-slate-400 font-black text-[10px] uppercase tracking-widest ml-1">Message *</Label>
                        <Textarea
                            disabled={isSubmitting}
                            value={formData.message}
                            onChange={(e) => handleInputChange("message", e.target.value)}
                            required
                            className="bg-slate-50 border-slate-200 focus:border-[#2B6CB0] min-h-[120px] rounded-xl resize-none font-medium p-4"
                        />
                    </div>

                    <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-slate-900 hover:bg-[#2B6CB0] text-white font-black uppercase tracking-widest py-6 rounded-xl shadow-lg transition-all active:scale-95"
                    >
                        {isSubmitting ? (
                            <span className="flex items-center gap-2">
                                <Loader2 className="w-4 h-4 animate-spin" /> Processing...
                            </span>
                        ) : (
                            <span className="flex items-center gap-2">
                                Transmit Message <Send className="w-4 h-4" />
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

      {/* FAQ Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
                <h2 className="text-3xl font-black text-slate-900 uppercase italic">Common Intel</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
                {faqs.map((faq, i) => (
                    <Card key={i} className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow rounded-2xl">
                        <CardContent className="p-6">
                            <h3 className="font-bold text-slate-900 flex items-start gap-3 mb-2 leading-tight">
                                <HelpCircle className="w-5 h-5 text-[#2B6CB0] shrink-0 mt-0.5" />
                                {faq.question}
                            </h3>
                            <p className="text-slate-600 text-sm pl-8 font-medium">
                                {faq.answer}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-0 relative h-[450px]">
        <iframe
            title="Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.8902674607427!2d78.50310917499912!3d17.322055904365462!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9992786f1711%3A0xc2a03126f2eff5c4!2s11-13-75%20Road%20No%202%2C%20Alkapuri%2C%20Kothapet%2C%20Hyderabad%2C%20Telangana%20500035!5e0!3m2!1sen!2sin!4v1694871600000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            className="grayscale hover:grayscale-0 transition-all duration-700"
        ></iframe>
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            <div className="bg-white/95 backdrop-blur-md px-6 py-3 rounded-full border border-slate-200 shadow-2xl flex items-center gap-2">
                <MapPin className="w-5 h-5 text-red-500 fill-red-500 animate-bounce" />
                <span className="text-slate-900 font-bold">Institute Campus</span>
            </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
