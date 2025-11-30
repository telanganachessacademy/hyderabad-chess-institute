"use client";

import { Star } from "lucide-react";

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
      text: "I used to find Rubik's cubes impossible. Pravins Universe made it so easy and fun to learn. Now I can solve it in under 2 minutes!",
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
    <section className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-white mb-16">
          Voices from the Universe
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div key={i} className="bg-slate-900/40 p-8 rounded-2xl border border-slate-800 backdrop-blur-sm relative">
              <div className="absolute -top-4 -left-2 text-7xl text-violet-900/50 font-serif leading-none">
                &ldquo;
              </div>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, starI) => (
                  <Star
                    key={starI}
                    className={`w-4 h-4 ${
                      starI < review.rating ? "text-yellow-400 fill-yellow-400" : "text-slate-700"
                    }`}
                  />
                ))}
              </div>
              <p className="text-slate-300 mb-6 relative z-10 italic">"{review.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center font-bold text-white text-sm">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-semibold text-sm">{review.name}</h4>
                  <span className="text-slate-500 text-xs uppercase tracking-wide">{review.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}