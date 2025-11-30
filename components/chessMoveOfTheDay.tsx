"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";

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
    <section className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-50 text-violet-700 text-xs font-bold uppercase tracking-wider mb-4 border border-violet-100">
            <HelpCircle className="w-3 h-3" />
            Common Queries
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                openIndex === index 
                  ? "bg-white border-violet-200 shadow-lg shadow-violet-100" 
                  : "bg-slate-50 border-transparent hover:bg-slate-100 hover:border-slate-200"
              }`}
            >
              <button
                className="w-full px-6 py-5 text-left flex items-center justify-between group"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span 
                  className={`font-semibold text-lg transition-colors ${
                    openIndex === index ? "text-violet-700" : "text-slate-700 group-hover:text-slate-900"
                  }`}
                >
                  {faq.question}
                </span>
                <span className={`p-1 rounded-full transition-all duration-300 ${openIndex === index ? "bg-violet-100 text-violet-600" : "bg-white text-slate-400 group-hover:text-slate-600 shadow-sm"}`}>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </span>
              </button>
              
              <div 
                className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                  openIndex === index ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-100/50 pt-2">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}