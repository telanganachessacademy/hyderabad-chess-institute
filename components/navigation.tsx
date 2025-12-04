"use client";

import { useState, useEffect } from "react";
import { Menu, X, ChevronDown, Phone, Mail } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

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

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems: NavItem[] = [
    { name: "Home", href: "/" },
    { 
      name: "Events", 
      href: "https://telanganachessacademy.com/tournaments/",
      isExternal: true 
    },
    { name: "Courses", href: "/courses" },
    { name: "Our Coaches", href: "/coaches" },
    { name: "Gallery", href: "/gallery" },
    { name: "Blogs", href: "/blogs" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md border-slate-200/60 shadow-sm"
          : "bg-white/50 backdrop-blur-sm border-transparent" 
      }`}
    >
      {/* 1. Top Contact Bar (Desktop Only - Data from Code B) */}
      <div className={`hidden lg:block w-full border-b border-slate-200/50 transition-all duration-300 ${
        isScrolled ? "h-0 opacity-0 overflow-hidden" : "h-10 opacity-100"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-end gap-6 text-xs font-medium text-slate-600">
          <a href="tel:+919864646481" className="flex items-center gap-2 hover:text-[#2B6CB0] transition-colors">
            <Phone className="w-3.5 h-3.5" />
            <span>WhatsApp/Call: +91 9864646481</span>
          </a>
          <span className="text-slate-300">|</span>
          <a href="mailto:bharatchessacademy@gmail.com" className="flex items-center gap-2 hover:text-[#2B6CB0] transition-colors">
            <Mail className="w-3.5 h-3.5" />
            <span>hyderabadchessinstitute@gmail.com</span>
          </a>
        </div>
      </div>

      {/* 2. Main Navigation Bar */}
      <div className={`transition-all duration-300 ${isScrolled ? "py-3" : "py-4"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo Section */}
            <Link href="/" className="flex items-center gap-3 group">
              {/* <div className="relative w-10 h-10 md:w-12 md:h-12 flex-shrink-0">
                 <Image
                    src="/logo.ico"
                    alt="Bharat Chess Academy Logo"
                    fill
                    className="object-contain"
                  />
              </div> */}
              <span className="text-lg md:text-xl font-bold tracking-tight bg-gradient-to-r from-[#2B6CB0] via-[#4299E1] to-[#F56565] bg-clip-text text-transparent group-hover:opacity-80 transition-opacity whitespace-nowrap">
                Hyderabad Chess Institute
              </span>
            </Link>

            {/* Desktop Navigation Links */}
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
                      className="flex items-center gap-1 px-4 py-2 text-sm font-semibold text-slate-600 hover:text-[#2B6CB0] transition-colors rounded-full hover:bg-slate-100"
                    >
                      {item.name}
                      <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-[#2B6CB0] transition-transform duration-200 group-hover:rotate-180" />
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      target={item.isExternal ? "_blank" : undefined}
                      className="block px-4 py-2 text-sm font-semibold text-slate-600 hover:text-[#2B6CB0] transition-colors rounded-full hover:bg-slate-100"
                    >
                      {item.name}
                    </Link>
                  )}

                  {/* Dropdown Menu */}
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
                            className="block px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-blue-50 hover:text-[#2B6CB0] rounded-xl transition-colors"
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
                href="https://coaching.telanganachessacademy.com/"
                target="_blank"
                className="ml-4 bg-[#2D3748] hover:bg-[#2B6CB0] text-white text-sm font-semibold px-6 py-2.5 rounded-full shadow-lg shadow-slate-900/10 transition-all hover:scale-105"
              >
                Online Coaching
              </Link>
            </nav>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden p-2 text-slate-700 hover:text-[#2B6CB0] hover:bg-slate-100 rounded-full transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl border-b border-slate-200 transition-all duration-300 overflow-hidden shadow-xl ${
          isMobileMenuOpen ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 py-6 space-y-4">
          {navItems.map((item) => (
            <div key={item.name}>
              {item.hasDropdown ? (
                <div className="space-y-2">
                  <div className="font-bold text-[#2B6CB0] text-xs tracking-wider uppercase opacity-90 mb-2">
                    {item.name}
                  </div>
                  <div className="pl-4 border-l-2 border-slate-100 space-y-3">
                    {item.dropdownItems?.map((subItem) => (
                      <Link
                        key={subItem.name}
                        href={subItem.href}
                        className="block text-slate-600 hover:text-[#2B6CB0] font-medium"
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
                  className="block text-lg font-semibold text-slate-800 hover:text-[#2B6CB0] transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              )}
            </div>
          ))}
          
          <div className="pt-4 border-t border-slate-100 space-y-4">
            <Link
              href="https://coaching.telanganachessacademy.com/"
              target="_blank"
              className="block w-full text-center bg-gradient-to-r from-[#2B6CB0] to-[#4299E1] text-white font-bold py-3 rounded-xl hover:opacity-90 transition-opacity shadow-md"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Online Coaching
            </Link>

            {/* Mobile Contact Info */}
            <div className="text-center space-y-2 pt-2 text-slate-500 text-sm">
              <a href="tel:+919864646481" className="flex items-center justify-center gap-2 hover:text-[#2B6CB0]">
                <Phone className="w-4 h-4" />
                <span>+91 9864646481</span>
              </a>
              <a href="mailto:bharatchessacademy@gmail.com" className="flex items-center justify-center gap-2 hover:text-[#2B6CB0]">
                <Mail className="w-4 h-4" />
                <span>hyderabadchessinstitute@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}