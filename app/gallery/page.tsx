"use client";

import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Image as ImageIcon, 
  Filter, 
  Sparkles, 
  Trophy, 
  Users, 
  BookOpen, 
  Camera, 
  Grid3X3, 
  List, 
  X, 
  ChevronLeft, 
  ChevronRight 
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "masonry">("grid");
  const [selectedImage, setSelectedImage] = useState<any | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Data from Code B
  const categories = [
    { id: "all", name: "All Photos", icon: Camera },
    { id: "tournaments", name: "Tournaments", icon: Trophy },
    { id: "certificate", name: "Certificates", icon: Users },
    { id: "events", name: "Events", icon: BookOpen },
  ];

  const galleryImages = [
    {
      id: 1,
      src: "/gallery-1.jpg", // Ensure these exist in your public folder
      title: "Organising Tournaments",
      category: "tournaments",
      description: "Our students competing in the championship.",
    },
    {
      id: 2,
      src: "/gallery-2.jpg",
      title: "Young Masters",
      category: "tournaments",
      description: "Young minds learning the mastery of chess.",
    },
    {
      id: 3,
      src: "/gallery-3.jpg",
      title: "Inhouse Tournaments",
      category: "tournaments",
      description: "Advanced strategy inhouse tournaments.",
    },
    {
      id: 4,
      src: "/certificate-1.jpg",
      title: "Fide Arbiter",
      category: "certificate",
      description: "Tejavath Naresh Sir Achievement.",
    },
    {
      id: 5,
      src: "/certificate-2.jpeg",
      title: "Certification",
      category: "certificate",
      description: "Recognizing excellence in coaching.",
    },
    {
      id: 6,
      src: "/certificate-3.jpeg",
      title: "National Arbiter",
      category: "certificate",
      description: "Official National Arbiter certification.",
    },
    {
      id: 7,
      src: "/academy.jpeg",
      title: "Inter-School Championship",
      category: "events",
      description: "Schools competing for the championship title.",
    },
    {
      id: 8,
      src: "/certificate.jpg",
      title: "Arena International Master",
      category: "certificate",
      description: "Prestigious International Title.",
    }
  ];

  const filteredItems = activeCategory === "all" 
    ? galleryImages 
    : galleryImages.filter(item => item.category === activeCategory);

  // Lightbox Handlers
  const openLightbox = (image: any) => {
    setSelectedImage(image);
    setCurrentImageIndex(filteredItems.findIndex((img) => img.id === image.id));
  };

  const closeLightbox = () => setSelectedImage(null);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextIndex = (currentImageIndex + 1) % filteredItems.length;
    setCurrentImageIndex(nextIndex);
    setSelectedImage(filteredItems[nextIndex]);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    const prevIndex = (currentImageIndex - 1 + filteredItems.length) % filteredItems.length;
    setCurrentImageIndex(prevIndex);
    setSelectedImage(filteredItems[prevIndex]);
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 selection:bg-violet-200 selection:text-violet-900">
      <Navigation />

      {/* =======================
          1. HERO SECTION (UI from Code A)
      ======================== */}
      <section className="relative pt-40 pb-16 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-violet-200/50 rounded-full blur-[100px] pointer-events-none mix-blend-multiply" />
        
        <div className="relative z-10 max-w-7xl mx-auto">
          <span className="inline-flex items-center py-1.5 px-4 rounded-full bg-cyan-50 border border-cyan-100 text-[#2B6CB0] text-sm font-semibold tracking-wide mb-6 shadow-sm">
            <ImageIcon className="w-3.5 h-3.5 inline mr-2 fill-[#2B6CB0]" /> Visual Journey
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight text-slate-900">
            Moments in the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2B6CB0] to-cyan-600">Academy</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed font-medium">
            From intense tournament finales to joyful learning moments. 
            Explore the memories that define our community.
          </p>
        </div>
      </section>

      {/* =======================
          2. FILTER & CONTROLS
      ======================== */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 border-b border-slate-200 sticky top-20 z-40 bg-white/80 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border flex items-center gap-2 ${
                    activeCategory === category.id
                      ? "bg-[#2B6CB0] border-[#2B6CB0] text-white shadow-lg shadow-blue-200 transform scale-105"
                      : "bg-white border-slate-200 text-slate-600 hover:text-[#2B6CB0] hover:border-blue-200 hover:bg-blue-50"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {category.name}
                </button>
              );
            })}
          </div>

          {/* View Toggle (From Code B) */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-md transition-all ${
                viewMode === "grid" ? "bg-white shadow-sm text-[#2B6CB0]" : "text-slate-500 hover:text-slate-700"
              }`}
              title="Grid View"
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("masonry")}
              className={`p-2 rounded-md transition-all ${
                viewMode === "masonry" ? "bg-white shadow-sm text-[#2B6CB0]" : "text-slate-500 hover:text-slate-700"
              }`}
              title="Masonry View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* =======================
          3. GALLERY GRID
      ======================== */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-[600px]">
        <motion.div 
          layout
          className={
            viewMode === "grid" 
              ? "grid md:grid-cols-2 lg:grid-cols-3 gap-8"
              : "columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8"
          }
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                onClick={() => openLightbox(item)}
                className="group relative bg-white rounded-[2rem] overflow-hidden border border-slate-200 hover:border-[#2B6CB0]/50 transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 cursor-pointer break-inside-avoid"
              >
                {/* Image Container */}
                <div className="relative overflow-hidden">
                  <div className={`${viewMode === 'grid' ? 'aspect-[4/3]' : ''} relative`}>
                     {/* Using regular img for external URLs or generic approach, 
                         swapping to Next/Image requires configured domains or local files */}
                    <img
                      src={item.src}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 right-4 z-10">
                      <Badge className="bg-white/95 backdrop-blur-md border border-white text-[#2B6CB0] font-bold hover:bg-white shadow-sm uppercase text-[10px] tracking-wider">
                          {categories.find(c => c.id === item.category)?.name}
                      </Badge>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 relative">
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-[#2B6CB0] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed font-medium">
                    {item.description}
                  </p>
                  
                  {/* Decorative Line */}
                  <div className="absolute bottom-0 left-0 h-1.5 bg-gradient-to-r from-[#2B6CB0] to-cyan-500 w-0 group-hover:w-full transition-all duration-500" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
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
          4. LIGHTBOX (Modal)
      ======================== */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 backdrop-blur-sm p-4"
            onClick={closeLightbox}
          >
            <div className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
              
              {/* Image Container */}
              <div className="relative bg-white rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  className="w-full max-h-[80vh] object-contain bg-slate-100"
                />
                
                {/* Caption Bar */}
                <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md p-6 border-t border-slate-100">
                  <h3 className="text-xl font-bold text-slate-900">{selectedImage.title}</h3>
                  <p className="text-slate-600">{selectedImage.description}</p>
                </div>
              </div>

              {/* Close Button */}
              <button 
                onClick={closeLightbox} 
                className="absolute -top-12 right-0 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
              >
                <X className="w-8 h-8" />
              </button>

              {/* Navigation Buttons */}
              <button 
                onClick={prevImage} 
                className="absolute left-0 top-1/2 -translate-y-1/2 -ml-4 md:-ml-12 p-3 bg-white text-slate-900 rounded-full shadow-lg hover:scale-110 transition-transform"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button 
                onClick={nextImage} 
                className="absolute right-0 top-1/2 -translate-y-1/2 -mr-4 md:-mr-12 p-3 bg-white text-slate-900 rounded-full shadow-lg hover:scale-110 transition-transform"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =======================
          5. CTA SECTION
      ======================== */}
      <section className="py-20 px-6 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-cyan-200/40 rounded-full blur-[80px] pointer-events-none mix-blend-multiply" />
          
          <div className="relative z-10">
            <h2 className="text-4xl font-extrabold text-slate-900 mb-6">
              Be Part of These <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2B6CB0] to-cyan-600">Moments</span>
            </h2>
            <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto font-medium">
              Join our community today. Whether you want to appear on the podium or just enjoy a friendly game, there's a place for you here.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                className="bg-slate-900 hover:bg-[#2B6CB0] text-white font-bold py-6 px-8 rounded-2xl shadow-lg shadow-slate-900/10 transition-all hover:scale-105"
                asChild
              >
                <Link href="/courses">
                    Enroll in a Course
                </Link>
              </Button>
              <Button 
                variant="outline" 
                className="bg-white border-2 border-slate-200 text-slate-700 hover:border-[#2B6CB0] hover:bg-blue-50 hover:text-[#2B6CB0] py-6 px-8 rounded-2xl font-semibold transition-all"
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