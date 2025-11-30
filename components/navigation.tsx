"use client";

import { useState, useEffect } from "react";
import { ChevronDown, Menu, X, Sparkles } from "lucide-react";
import Link from "next/link";
// import Image from "next/image"; // Uncomment if you have the logo image

interface NavItem {
  name: string;
  href: string;
  isExternal?: boolean;
  hasDropdown?: boolean;
  dropdownItems?: { name: string; href: string }[];
}

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  // Handle scroll effect for light mode glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems: NavItem[] = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Courses", href: "/courses" },
    // { name: "Events", href: "/events" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
        isScrolled
          ? "bg-white/80 backdrop-blur-md border-slate-200/60 shadow-sm py-3" // Light mode scroll state
          : "bg-transparent border-transparent py-5" // Transparent top state
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* 1. Logo Section */}
          <Link href="/" className="flex items-center gap-2 group">
             {/* Gradient Icon Container */}
            <div className="bg-gradient-to-br from-violet-600 to-indigo-600 p-2 rounded-lg shadow-md shadow-violet-200">
                <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg md:text-xl font-bold text-slate-900 tracking-tight group-hover:text-violet-700 transition-colors">
              Aditya Chess Academy
            </span>
          </Link>

          {/* 2. Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.name}
                className="relative group px-1"
                onMouseEnter={() => setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {item.hasDropdown ? (
                  <button
                    className="flex items-center gap-1 px-4 py-2 text-sm font-semibold text-slate-600 hover:text-violet-700 transition-colors rounded-full hover:bg-slate-100"
                  >
                    {item.name}
                    <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-violet-600 transition-transform duration-200 group-hover:rotate-180" />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    target={item.isExternal ? "_blank" : undefined}
                    className="block px-4 py-2 text-sm font-semibold text-slate-600 hover:text-violet-700 transition-colors rounded-full hover:bg-slate-100"
                  >
                    {item.name}
                  </Link>
                )}

                {/* Dropdown Menu - Light Theme */}
                {item.hasDropdown && (
                  <div
                    className={`absolute top-full left-0 pt-2 w-56 transition-all duration-200 transform origin-top-left ${
                      activeDropdown === item.name
                        ? "opacity-100 scale-100 translate-y-0 visible"
                        : "opacity-0 scale-95 -translate-y-2 invisible"
                    }`}
                  >
                    <div className="bg-white border border-slate-100 rounded-2xl shadow-xl shadow-slate-200/50 overflow-hidden p-1.5">
                      {item.dropdownItems?.map((subItem) => (
                        <Link
                          key={subItem.name}
                          href={subItem.href}
                          className="block px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-violet-50 hover:text-violet-700 rounded-xl transition-colors"
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* CTA Button */}
            <Link
              href="/book-demo"
              className="ml-4 bg-slate-900 hover:bg-violet-700 text-white text-sm font-semibold px-6 py-2.5 rounded-full shadow-lg shadow-slate-900/10 transition-all hover:scale-105"
            >
              Book a Demo
            </Link>
          </nav>

          {/* 3. Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-slate-700 hover:text-violet-700 hover:bg-slate-100 rounded-full transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* 4. Mobile Menu Overlay - Light Theme */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl border-b border-slate-200 transition-all duration-300 overflow-hidden shadow-xl ${
          isMobileMenuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 py-6 space-y-4">
          {navItems.map((item) => (
            <div key={item.name}>
              {item.hasDropdown ? (
                <div className="space-y-2">
                  <div className="font-bold text-violet-600 text-xs tracking-wider uppercase opacity-90 mb-2">
                    {item.name}
                  </div>
                  <div className="pl-4 border-l-2 border-slate-100 space-y-3">
                    {item.dropdownItems?.map((subItem) => (
                      <Link
                        key={subItem.name}
                        href={subItem.href}
                        className="block text-slate-600 hover:text-violet-700 font-medium"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  href={item.href}
                  target={item.isExternal ? "_blank" : undefined}
                  className="block text-lg font-semibold text-slate-800 hover:text-violet-700 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              )}
            </div>
          ))}
          <div className="pt-4 border-t border-slate-100">
            <Link
              href="/book-demo"
              className="block w-full text-center bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold py-3 rounded-xl hover:opacity-90 transition-opacity shadow-md"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Book a Demo
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}