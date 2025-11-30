"use client";

import Link from "next/link";
import { 
  Facebook, 
  Instagram, 
  Twitter, 
  Youtube, 
  Mail, 
  MapPin, 
  Phone, 
  Sparkles, 
  Heart 
} from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-300 font-sans">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* 1. Brand Section */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-gradient-to-br from-violet-600 to-cyan-600 p-2 rounded-lg">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Pravins<span className="text-violet-400">Universe</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Empowering minds through Chess, Creative Arts, and Logic. 
              Join us to unlock your potential and master new skills.
            </p>
            <div className="flex gap-4 pt-2">
              <SocialLink href="#" icon={<Facebook className="w-5 h-5" />} label="Facebook" />
              <SocialLink href="#" icon={<Instagram className="w-5 h-5" />} label="Instagram" />
              <SocialLink href="#" icon={<Youtube className="w-5 h-5" />} label="YouTube" />
              <SocialLink href="#" icon={<Twitter className="w-5 h-5" />} label="Twitter" />
            </div>
          </div>

          {/* 2. Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/about" className="hover:text-violet-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-violet-400 transition-colors">
                  Our Courses
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-violet-400 transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-violet-400 transition-colors">
                  Events & Tournaments
                </Link>
              </li>
              <li>
                <Link href="https://coaching.telanganachessacademy.com/" target="_blank" className="hover:text-violet-400 transition-colors">
                  Student Login
                </Link>
              </li>
            </ul>
          </div>

          {/* 3. Programs */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Programs</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/courses#chess" className="hover:text-cyan-400 transition-colors">
                  Professional Chess
                </Link>
              </li>
              <li>
                <Link href="/courses#cubing" className="hover:text-cyan-400 transition-colors">
                  Speed Cubing
                </Link>
              </li>
              <li>
                <Link href="/courses#arts" className="hover:text-cyan-400 transition-colors">
                  Creative Arts
                </Link>
              </li>
              <li>
                <Link href="/courses#handwriting" className="hover:text-cyan-400 transition-colors">
                  Handwriting
                </Link>
              </li>
            </ul>
          </div>

          {/* 4. Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-violet-500 shrink-0" />
                <span>
                  Kukatpally & Miyapur Branches,<br />
                  Hyderabad, Telangana.
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-violet-500 shrink-0" />
                <a href="tel:+917893517552" className="hover:text-white transition-colors">
                  +91 78935 17552
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-violet-500 shrink-0" />
                <a href="mailto:rajkumarchessmaster@gmail.com" className="hover:text-white transition-colors">
                  rajkumarchessmaster@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>
            &copy; {currentYear} Pravins Universe. All rights reserved.
          </p>
          <div className="flex items-center gap-1">
             <span>Made with</span>
             <Heart className="w-3 h-3 text-red-500 fill-red-500" />
             <span>for Learners everywhere.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Helper Component for Social Icons
function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-10 h-10 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-slate-400 hover:bg-violet-600 hover:text-white hover:border-violet-500 transition-all duration-300"
    >
      {icon}
    </a>
  );
}