"use client";

import { Star, Quote, Users, Trophy, Heart } from "lucide-react";

export function Testimonials() {
  // Data from Source B, adapted for the UI of Source A
  const testimonials = [
    {
      id: 1,
      name: "Jyothi Yadav",
      role: "Intermediate Player",
      rating: 5,
      text: "My daughter has improved tremendously since joining the academy. The instructors are patient, knowledgeable, and make learning chess fun.",
      image: "/jyothi.png",
      color: "text-purple-600",
      bg: "bg-purple-50",
      border: "border-purple-100",
    },
    {
      id: 2,
      name: "Khilend Sahu",
      role: "Adult Beginner",
      rating: 5,
      text: "I started as a complete beginner and now I'm competing in local tournaments. The structured curriculum and personalized attention made all the difference.",
      image: "/khilend.png",
      color: "text-blue-600",
      bg: "bg-blue-50",
      border: "border-blue-100",
    },
    {
      id: 3,
      name: "Arjun Biru",
      role: "Intermediate Player",
      rating: 5,
      text: "The online coaching sessions are fantastic! I can learn from expert coaches from the comfort of my home. My rating has increased by 300 points.",
      image: "/arjun.png",
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      border: "border-emerald-100",
    },
    {
      id: 4,
      name: "Dandu Ravi",
      role: "Tournament Player",
      rating: 5,
      text: "The academy's focus on both tactical and strategic understanding has elevated my game. I recently won my first regional tournament!",
      image: "/dandu.png",
      color: "text-pink-600",
      bg: "bg-pink-50",
      border: "border-pink-100",
    },
    {
      id: 5,
      name: "Krarjun Gaud",
      role: "Parent",
      rating: 5,
      text: "The coaches here understand how to work with young children. My son looks forward to every lesson and has developed excellent concentration skills.",
      image: "/gaud.png",
      color: "text-violet-600",
      bg: "bg-violet-50",
      border: "border-violet-100",
    },
    {
      id: 6,
      name: "Chandu Shekhar",
      role: "Student",
      rating: 5,
      text: "Never thought I could learn chess, but the patient instructors proved me wrong. Chess has become my favorite hobby and mental exercise.",
      image: "/andu.png",
      color: "text-cyan-600",
      bg: "bg-cyan-50",
      border: "border-cyan-100",
    },
  ];

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden border-t border-slate-200">
      
      {/* Background Decoration (From UI A) */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-[#2B6CB0]/20 rounded-full blur-[100px] pointer-events-none mix-blend-multiply" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-purple-200/40 rounded-full blur-[100px] pointer-events-none mix-blend-multiply" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Voices from our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2B6CB0] to-purple-600">Community</span>
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Hear from the students and parents who are transforming their strategic thinking with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div 
              key={item.id} 
              className={`p-8 rounded-3xl border shadow-sm hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300 relative group ${item.bg} ${item.border}`}
            >
              {/* Decorative Quote Icon */}
              <div className="absolute top-6 right-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote className={`w-12 h-12 fill-current ${item.color}`} />
              </div>

              {/* Star Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, starI) => (
                  <Star
                    key={starI}
                    className={`w-4 h-4 ${
                      starI < item.rating 
                        ? `${item.color} fill-current` 
                        : "text-slate-300 fill-slate-200"
                    }`}
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-slate-700 mb-8 relative z-10 font-medium leading-relaxed italic">
                "{item.text}"
              </p>

              {/* User Info */}
              <div className="flex items-center gap-4 mt-auto">
                {/* Fallback to initial if image fails, or use img tag */}
                <div className={`w-12 h-12 rounded-full border-2 border-white shadow-md overflow-hidden flex-shrink-0 bg-white`}>
                   <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // Fallback logic if needed, visual only here
                        (e.target as HTMLImageElement).style.display = 'none';
                        (e.target as HTMLImageElement).parentElement!.innerText = item.name.charAt(0);
                        (e.target as HTMLImageElement).parentElement!.classList.add('flex', 'items-center', 'justify-center', 'font-bold', item.color);
                      }}
                   />
                </div>
                <div>
                  <h4 className="text-slate-900 font-bold text-sm">{item.name}</h4>
                  <span className={`text-xs font-bold uppercase tracking-wide opacity-80 ${item.color}`}>{item.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Success Stories Stats (From Code B, Styled like Code A) */}
        <div className="mt-20">
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-slate-200 shadow-xl max-w-4xl mx-auto text-center relative overflow-hidden">
             
             {/* Gradient Border Overlay */}
             <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 pointer-events-none" />

            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4 relative z-10">Join Our Success Stories</h3>
            <p className="text-slate-600 mb-10 max-w-2xl mx-auto relative z-10">
              Whether you're a complete beginner or looking to improve your competitive play, our academy provides the perfect environment for growth.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 relative z-10">
              <div className="flex flex-col items-center gap-2 p-4 rounded-2xl hover:bg-slate-50 transition-colors">
                <div className="p-3 bg-blue-100 rounded-full text-[#2B6CB0] mb-1">
                  <Users className="w-6 h-6" />
                </div>
                <div className="text-3xl font-bold text-[#2B6CB0]">500+</div>
                <div className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Happy Students</div>
              </div>

              <div className="flex flex-col items-center gap-2 p-4 rounded-2xl hover:bg-slate-50 transition-colors">
                <div className="p-3 bg-purple-100 rounded-full text-purple-600 mb-1">
                  <Heart className="w-6 h-6" />
                </div>
                <div className="text-3xl font-bold text-purple-600">95%</div>
                <div className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Satisfaction Rate</div>
              </div>

              <div className="flex flex-col items-center gap-2 p-4 rounded-2xl hover:bg-slate-50 transition-colors">
                <div className="p-3 bg-emerald-100 rounded-full text-emerald-600 mb-1">
                  <Trophy className="w-6 h-6" />
                </div>
                <div className="text-3xl font-bold text-emerald-600">50+</div>
                <div className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Tournament Winners</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}