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
  Heart,
  Globe,
  ArrowUpRight,
} from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const academyLinks = [
    {
      name: "Telangana Chess Academy",
      href: "https://telanganachessacademy.com/",
      domain: "telanganachessacademy.com",
    },
    {
      name: "Telangana Chess Institute",
      href: "https://telanganachess.com/",
      domain: "telanganachess.com",
    },
    {
      name: "Telangana Chess School",
      href: "https://www.telanganachessschool.com/",
      domain: "telanganachessschool.com",
    },
    {
      name: "Telangana Chess School",
      href: "https://www.telanganachessachool.com/",
      domain: "telanganachessachool.com",
    },
    {
      name: "Telangana Chess Foundation",
      href: "#",
      domain: "Telangana Chess Foundation",
    },
    {
      name: "Telangana Sports Academy",
      href: "#",
      domain: "Telangana Sports Academy",
    },
    {
      name: "Telangana Chess Centre",
      href: "#",
      domain: "Telangana Chess Centre",
    },
    {
      name: "Bharat Chess Academy",
      href: "https://www.bharatchessacademy.com/",
      domain: "bharatchessacademy.com",
    },
    {
      name: "Bharat Chess School",
      href: "https://bharatchess.com/",
      domain: "bharatchess.com",
    },
    {
      name: "Bharat Chess School",
      href: "https://www.bharatchessschool.com/",
      domain: "bharatchessschool.com",
    },
    {
      name: "Bharat Chess Institute",
      href: "http://www.bharatchessinstitute.com/",
      domain: "bharatchessinstitute.com",
    },
    {
      name: "Bharat Sports Academy",
      href: "#",
      domain: "Bharat Sports Academy",
    },
    {
      name: "Hyderabad Chess Institute",
      href: "https://www.hyderabadchessinstitute.com/",
      domain: "hyderabadchessinstitute.com",
    },
    {
      name: "Hyderabad Chess Club",
      href: "#",
      domain: "Hyderabad Chess Club",
    },
    {
      name: "Live Student Classroom",
      href: "https://app.chesslang.com/app",
      domain: "app.chesslang.com",
    },
  ];

  return (
    <footer className="bg-slate-50 border-t border-slate-200 text-slate-600 font-sans">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">

          {/* 1. Brand Section */}
          <div className="space-y-4 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-gradient-to-br from-violet-600 to-indigo-600 p-2 rounded-xl shadow-md shadow-violet-200">
                <Sparkles className="w-5 h-5 text-white" />
              </div>

              <span className="text-xl font-extrabold text-slate-900 tracking-tight">
                Hyderabad Chess Institute
              </span>
            </Link>

            <p className="text-sm text-slate-600 leading-relaxed max-w-xs font-medium">
              Empowering minds through Chess, Creative Arts, and Logic.
              Join us to unlock your potential and master new skills.
            </p>

            <div className="flex gap-3 pt-4">
              <SocialLink
                href="#"
                icon={<Facebook className="w-5 h-5" />}
                label="Facebook"
              />
              <SocialLink
                href="#"
                icon={<Instagram className="w-5 h-5" />}
                label="Instagram"
              />
              <SocialLink
                href="#"
                icon={<Youtube className="w-5 h-5" />}
                label="YouTube"
              />
              <SocialLink
                href="#"
                icon={<Twitter className="w-5 h-5" />}
                label="Twitter"
              />
            </div>
          </div>

          {/* 2. Quick Links */}
          <div>
            <h3 className="text-slate-900 font-bold text-lg mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm font-medium">
              <li>
                <Link
                  href="/about"
                  className="hover:text-violet-700 transition-colors"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  href="/courses"
                  className="hover:text-violet-700 transition-colors"
                >
                  Our Courses
                </Link>
              </li>

              <li>
                <Link
                  href="/gallery"
                  className="hover:text-violet-700 transition-colors"
                >
                  Gallery
                </Link>
              </li>

              <li>
                <Link
                  href="/events"
                  className="hover:text-violet-700 transition-colors"
                >
                  Events & Tournaments
                </Link>
              </li>

              <li>
                <Link
                  href="https://coaching.telanganachessacademy.com/"
                  target="_blank"
                  className="hover:text-violet-700 transition-colors"
                >
                  Student Login
                </Link>
              </li>
            </ul>
          </div>

          {/* 3. Programs */}
          <div>
            <h3 className="text-slate-900 font-bold text-lg mb-4">
              Programs
            </h3>

            <ul className="space-y-3 text-sm font-medium">
              <li>
                <Link
                  href="/courses#chess"
                  className="hover:text-cyan-600 transition-colors"
                >
                  Professional Chess
                </Link>
              </li>

              <li>
                <Link
                  href="/courses#cubing"
                  className="hover:text-cyan-600 transition-colors"
                >
                  Speed Cubing
                </Link>
              </li>

              <li>
                <Link
                  href="/courses#arts"
                  className="hover:text-cyan-600 transition-colors"
                >
                  Creative Arts
                </Link>
              </li>

              <li>
                <Link
                  href="/courses#handwriting"
                  className="hover:text-cyan-600 transition-colors"
                >
                  Handwriting
                </Link>
              </li>
            </ul>
          </div>

          {/* 4. Our Network */}
          <div className="md:col-span-2 lg:col-span-1">
            <h3 className="text-slate-900 font-bold text-lg mb-4 flex items-center gap-2">
              <Globe className="w-5 h-5 text-violet-600" />
              Our Network
            </h3>

            <ul className="space-y-3 text-sm font-medium">
              {academyLinks.map((academy, index) => (
                <li key={index}>
                  <a
                    href={academy.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-1 hover:text-violet-700 transition-colors"
                  >
                    <span>{academy.name}</span>

                    <ArrowUpRight className="w-3 h-3 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 5. Contact Info */}
          <div>
            <h3 className="text-slate-900 font-bold text-lg mb-4">
              Contact Us
            </h3>

            <ul className="space-y-4 text-sm font-medium">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-violet-600 shrink-0 mt-0.5" />

                <span>
                  Addess
                </span>
              </li>

              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-violet-600 shrink-0" />

                <a
                  href="tel:+917893517552"
                  className="hover:text-violet-700 transition-colors"
                >
                  +91 9864646481
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-violet-600 shrink-0" />

                <a
                  href="mailto:hyderabadchessinstitute@gmail.com"
                  className="hover:text-violet-700 transition-colors break-all"
                >
                  hyderabadchessinstitute@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-medium">
          <p>
            &copy; {currentYear} Hyderabad Chess Institute. All rights
            reserved.
          </p>

          <div className="flex items-center gap-1">
            <span>Made with</span>

            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />

            <span>for Learners everywhere.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Helper Component for Social Icons
function SocialLink({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-violet-600 hover:text-white hover:border-violet-600 hover:shadow-lg hover:shadow-violet-200 transition-all duration-300 transform hover:-translate-y-1"
    >
      {icon}
    </a>
  );
}
