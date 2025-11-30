"use client";

import { Star, Quote } from "lucide-react";

export function Testimonials() {
  const reviews = [
    {
      name: "Sandeep K.",
      role: "Parent",
      text: "The chess coaching is exceptional. My son has improved his focus drastically and even started winning local tournaments.",
      rating: 5,
    },
    {
      name: "Ananya R.",
      role: "Student",
      text: "I used to find Rubik's cubes impossible. Aditya Chess Academy made it so easy and fun to learn. Now I can solve it in under 2 minutes!",
      rating: 5,
    },
    {
      name: "Meera Reddy",
      role: "Parent",
      text: "The art workshops are therapeutic. It's not just about drawing, it's about expressing yourself. Highly recommended.",
      rating: 4,
    },
  ];

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden border-t border-slate-200">
      
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-violet-200/40 rounded-full blur-[100px] pointer-events-none mix-blend-multiply" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-blue-200/40 rounded-full blur-[100px] pointer-events-none mix-blend-multiply" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Voices from our <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600">Community</span>
          </h2>
          <p className="text-slate-600 text-lg">
            Hear from the students and parents who are part of our journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div 
              key={i} 
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300 relative group"
            >
              {/* Decorative Quote Icon */}
              <div className="absolute top-6 right-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote className="w-12 h-12 text-violet-600 fill-violet-600" />
              </div>

              {/* Star Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, starI) => (
                  <Star
                    key={starI}
                    className={`w-5 h-5 ${
                      starI < review.rating 
                        ? "text-amber-400 fill-amber-400" 
                        : "text-slate-200 fill-slate-100"
                    }`}
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-slate-600 mb-8 relative z-10 font-medium leading-relaxed">
                "{review.text}"
              </p>

              {/* User Info */}
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center font-bold text-white text-lg shadow-md">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-slate-900 font-bold text-sm">{review.name}</h4>
                  <span className="text-violet-600 text-xs font-semibold uppercase tracking-wide">{review.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}