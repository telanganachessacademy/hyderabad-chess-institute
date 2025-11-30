"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export function FAQSection() {
  const faqs = [
    {
      question: "What is the starting age for kids?",
      answer: "We accept students as young as 5 years old for Chess and Arts. For Cubing, we recommend 7+ years depending on motor skills."
    },
    {
      question: "Are classes conducted online or offline?",
      answer: "We primarily offer high-quality online interactive sessions via Zoom/Meet. We also have offline centers in select locations."
    },
    {
      question: "Do you provide a demo class?",
      answer: "Yes! We offer a free 30-minute assessment and demo session to understand the student's level and interests."
    },
    {
      question: "How do I track my child's progress?",
      answer: "We provide monthly progress reports and organize regular internal tournaments to benchmark performance."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-slate-950">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`rounded-xl border transition-all duration-300 ${
                openIndex === index 
                  ? "bg-slate-900 border-violet-500/50 shadow-[0_0_15px_rgba(139,92,246,0.1)]" 
                  : "bg-transparent border-slate-800 hover:border-slate-700"
              }`}
            >
              <button
                className="w-full px-6 py-5 text-left flex items-center justify-between"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className={`font-medium text-lg ${openIndex === index ? "text-violet-300" : "text-white"}`}>
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-violet-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-500" />
                )}
              </button>
              <div 
                className={`px-6 text-slate-400 overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? "max-h-40 pb-5 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                {faq.answer}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}