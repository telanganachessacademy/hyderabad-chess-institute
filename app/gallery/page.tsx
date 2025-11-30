"use client";

import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Image as ImageIcon, Filter, Sparkles, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const galleryItems = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&q=80&w=800&h=600",
      title: "State Championship 2024",
      category: "Tournament",
      description: "Our junior students competing at the highest state level.",
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1586165368502-1bad197a6461?auto=format&fit=crop&q=80&w=800&h=600",
      title: "Simultaneous Exhibition",
      category: "Event",
      description: "Head Coach Pravin playing 20 students simultaneously.",
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1580894908361-967195033215?auto=format&fit=crop&q=80&w=800&h=600",
      title: "Advanced Strategy Workshop",
      category: "Class",
      description: "Students analyzing complex middlegame positions.",
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=800&h=600",
      title: "Awards Ceremony",
      category: "Achievement",
      description: "Celebrating the victories of our young grandmasters.",
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1560174038-da43ac74f01b?auto=format&fit=crop&q=80&w=800&h=600",
      title: "Creative Arts Session",
      category: "Class",
      description: "Where logic meets creativity. Our weekend art workshop.",
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1599586120429-4828d5dabb04?auto=format&fit=crop&q=80&w=800&h=600",
      title: "Chess in the Park",
      category: "Community",
      description: "Free chess lessons for the local community on Sunday.",
    },
    {
      id: 7,
      image: "https://images.unsplash.com/photo-1596495578065-6e0763fa1178?auto=format&fit=crop&q=80&w=800&h=600",
      title: "Speed Cubing Finals",
      category: "Tournament",
      description: "Intense focus during the 3x3 speed cubing finals.",
    },
    {
      id: 8,
      image: "https://images.unsplash.com/photo-1544531586-fde5298cdd40?auto=format&fit=crop&q=80&w=800&h=600",
      title: "Junior Summer Camp",
      category: "Camp",
      description: "Summer intensive program for young players.",
    },
    {
      id: 9,
      image: "https://images.unsplash.com/photo-1606092195730-5d7b9af1ef4d?auto=format&fit=crop&q=80&w=800&h=600",
      title: "Academy vs University",
      category: "Match",
      description: "Friendly competition with the local university team.",
    },
    {
      id: 10,
      image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=800&h=600",
      title: "Endgame Study Night",
      category: "Class",
      description: "Deep dive into complex endgame positions and theory.",
    },
    {
      id: 11,
      image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&q=80&w=800&h=600",
      title: "Trophy Collection",
      category: "Achievement",
      description: "The growing collection of awards won by our students.",
    },
    {
      id: 12,
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800&h=600",
      title: "Online Analysis",
      category: "Class",
      description: "Live Zoom analysis of World Championship games.",
    },
  ];

  const categories = ["All", "Tournament", "Class", "Event", "Community", "Achievement"];

  const filteredItems = activeCategory === "All" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <main className="min-h-screen bg-slate-950 text-white selection:bg-violet-500/30">
      <Navigation />

      {/* =======================
          1. HERO SECTION
      ======================== */}
      <section className="relative pt-40 pb-16 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-violet-900/20 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="relative z-10 max-w-7xl mx-auto">
          <span className="inline-block py-1 px-3 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium tracking-wide mb-6">
            <ImageIcon className="w-3 h-3 inline mr-2" /> Visual Journey
          </span>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
            Moments in the <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">Universe</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            From intense tournament finales to joyful creative workshops. 
            Explore the memories that define our community.
          </p>
        </div>
      </section>

      {/* =======================
          2. FILTER TABS
      ======================== */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 border-b border-slate-800/50 sticky top-20 z-40 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
                activeCategory === category
                  ? "bg-violet-600 border-violet-500 text-white shadow-[0_0_15px_rgba(124,58,237,0.4)]"
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-600"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* =======================
          3. GALLERY GRID
      ======================== */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-[600px]">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map(({ id, image, title, category, description }) => (
            <div
              key={id}
              className="group relative bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-violet-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-violet-900/10"
            >
              {/* Image Container */}
              <div className="aspect-[4/3] overflow-hidden relative">
                <Image
                  src={image}
                  alt={title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
                
                {/* Category Badge (Floating) */}
                <div className="absolute top-4 right-4">
                    <Badge className="bg-slate-950/80 backdrop-blur-sm border border-slate-700 text-cyan-400 hover:bg-slate-900">
                        {category}
                    </Badge>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 relative">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-violet-400 transition-colors">
                  {title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {description}
                </p>
                
                {/* Decorative Line */}
                <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-violet-600 to-cyan-600 w-0 group-hover:w-full transition-all duration-500" />
              </div>
            </div>
          ))}
        </div>
        
        {filteredItems.length === 0 && (
            <div className="text-center py-20 text-slate-500">
                <Filter className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No items found in this category.</p>
            </div>
        )}
      </section>

      {/* =======================
          4. CTA SECTION
      ======================== */}
      <section className="py-20 px-6 bg-slate-900 border-t border-slate-800">
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px] pointer-events-none" />
          
          <div className="relative z-10">
            <h2 className="text-4xl font-bold text-white mb-6">
              Be Part of These <span className="text-violet-400">Moments</span>
            </h2>
            <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
              Join our community today. Whether you want to appear on the podium or just enjoy a friendly game, there's a place for you here.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold py-6 px-8 rounded-xl shadow-lg"
                asChild
              >
                <Link href="/courses">
                    Enroll in a Course
                </Link>
              </Button>
              <Button 
                variant="outline" 
                className="border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 py-6 px-8 rounded-xl"
                asChild
              >
                <Link href="/book-demo">
                    <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                    Book a Free Demo
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}