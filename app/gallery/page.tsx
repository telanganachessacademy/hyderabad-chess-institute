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
    <main className="min-h-screen bg-slate-50 text-slate-900 selection:bg-violet-200 selection:text-violet-900">
      <Navigation />

      {/* =======================
          1. HERO SECTION
      ======================== */}
      <section className="relative pt-40 pb-16 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
        {/* Background Effects (Light Mode) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-violet-200/50 rounded-full blur-[100px] pointer-events-none mix-blend-multiply" />
        
        <div className="relative z-10 max-w-7xl mx-auto">
          <span className="inline-flex items-center py-1.5 px-4 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-700 text-sm font-semibold tracking-wide mb-6 shadow-sm">
            <ImageIcon className="w-3.5 h-3.5 inline mr-2 fill-cyan-700" /> Visual Journey
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight text-slate-900">
            Moments in the <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-cyan-600">Academy</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed font-medium">
            From intense tournament finales to joyful creative workshops. 
            Explore the memories that define our community.
          </p>
        </div>
      </section>

      {/* =======================
          2. FILTER TABS
      ======================== */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 border-b border-slate-200 sticky top-20 z-40 bg-white/80 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border ${
                activeCategory === category
                  ? "bg-violet-600 border-violet-600 text-white shadow-lg shadow-violet-200 transform scale-105"
                  : "bg-white border-slate-200 text-slate-600 hover:text-violet-700 hover:border-violet-200 hover:bg-violet-50"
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
              className="group relative bg-white rounded-[2rem] overflow-hidden border border-slate-200 hover:border-violet-200 transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1"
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
                
                {/* Overlay Gradient (Subtle dark gradient for badge readability) */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Category Badge (Floating) */}
                <div className="absolute top-4 right-4 z-10">
                    <Badge className="bg-white/95 backdrop-blur-md border border-white text-violet-700 font-bold hover:bg-white shadow-sm">
                        {category}
                    </Badge>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 relative">
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-violet-700 transition-colors">
                  {title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed font-medium">
                  {description}
                </p>
                
                {/* Decorative Line */}
                <div className="absolute bottom-0 left-0 h-1.5 bg-gradient-to-r from-violet-500 to-cyan-500 w-0 group-hover:w-full transition-all duration-500" />
              </div>
            </div>
          ))}
        </div>
        
        {filteredItems.length === 0 && (
            <div className="text-center py-24 text-slate-400">
                <div className="bg-slate-100 p-6 rounded-full w-fit mx-auto mb-4">
                  <Filter className="w-8 h-8 opacity-50 text-slate-500" />
                </div>
                <p className="text-lg font-medium text-slate-600">No items found in this category.</p>
            </div>
        )}
      </section>

      {/* =======================
          4. CTA SECTION
      ======================== */}
      <section className="py-20 px-6 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto text-center relative">
          {/* Background Blob */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-cyan-200/40 rounded-full blur-[80px] pointer-events-none mix-blend-multiply" />
          
          <div className="relative z-10">
            <h2 className="text-4xl font-extrabold text-slate-900 mb-6">
              Be Part of These <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-cyan-600">Moments</span>
            </h2>
            <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto font-medium">
              Join our community today. Whether you want to appear on the podium or just enjoy a friendly game, there's a place for you here.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                className="bg-slate-900 hover:bg-violet-700 text-white font-bold py-6 px-8 rounded-2xl shadow-lg shadow-slate-900/10 transition-all hover:scale-105"
                asChild
              >
                <Link href="/courses">
                    Enroll in a Course
                </Link>
              </Button>
              <Button 
                variant="outline" 
                className="bg-white border-2 border-slate-200 text-slate-700 hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700 py-6 px-8 rounded-2xl font-semibold transition-all"
                asChild
              >
                <Link href="/book-demo">
                    <Sparkles className="w-4 h-4 mr-2 text-amber-500 fill-amber-500" />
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