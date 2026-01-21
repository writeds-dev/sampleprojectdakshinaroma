"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FaFacebookF, FaInstagram, FaTripadvisor } from "react-icons/fa";
import { ArrowRight, MapPin, Phone, Mail } from "lucide-react";

export default function DakshinAromaFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1a1a1a] text-white pt-24 pb-10 relative overflow-hidden">
      {/* Large Decorative Background Text */}
      <div className="absolute -bottom-10 right-0 text-[15rem] font-serif font-black text-white/[0.03] leading-none pointer-events-none select-none">
        DAKSHIN
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-8 mb-20">
          
          {/* --- BRAND COLUMN (4 Cols) --- */}
          <div className="lg:col-span-4 space-y-8">
            <Link href="/" className="block">
              <Image
                width={160}
                height={80}
                src="/shared/100.png" 
                alt="Dakshin Aroma Logo"
                className="brightness-0 invert object-contain"
              />
            </Link>
            <p className="text-neutral-400 text-lg font-light leading-relaxed max-w-sm">
              An odyssey of South Indian flavors, where heritage recipes meet the elegance of modern fine dining.
            </p>
            <div className="flex gap-4">
              {[
                { icon: <FaInstagram />, href: "#" },
                { icon: <FaFacebookF />, href: "#" },
                { icon: <FaTripadvisor />, href: "#" },
              ].map((social, i) => (
                <Link
                  key={i}
                  href={social.href}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-sm hover:bg-white hover:text-black transition-all duration-500"
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>

          {/* --- LINKS COLUMN 1 (2 Cols) --- */}
          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-500">The Experience</h4>
            <ul className="space-y-4">
              {["The Menu", "Our Story", "Private Dining", "Gift Cards"].map((link) => (
                <li key={link}>
                  <Link href={`/${link.toLowerCase().replace(" ", "-")}`} className="text-neutral-400 hover:text-white text-sm transition-colors duration-300 font-light">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* --- LINKS COLUMN 2 (2 Cols) --- */}
          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-500">Reservations</h4>
            <ul className="space-y-4">
              {["Book a Table", "Group Booking", "Special Occasions", "Waitlist"].map((link) => (
                <li key={link}>
                  <Link href={`/${link.toLowerCase().replace(" ", "-")}`} className="text-neutral-400 hover:text-white text-sm transition-colors duration-300 font-light">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* --- NEWSLETTER COLUMN (4 Cols) --- */}
          <div className="lg:col-span-4 space-y-8">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-500">The Inner Circle</h4>
            <div className="space-y-4">
              <p className="text-sm text-neutral-400 font-light">
                Join our mailing list for seasonal menu previews and exclusive chef&apos;s table invites.
              </p>
              <div className="relative group">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:outline-none focus:border-emerald-500 transition-colors placeholder:text-neutral-600"
                />
                <button className="absolute right-0 top-1/2 -translate-y-1/2 text-white hover:text-emerald-500 transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div className="pt-4 space-y-3">
               <div className="flex items-center gap-3 text-xs text-neutral-400">
                  <MapPin className="w-3 h-3 text-emerald-500" />
                  <span>123 Culinary Road, Fine District</span>
               </div>
               <div className="flex items-center gap-3 text-xs text-neutral-400">
                  <Phone className="w-3 h-3 text-emerald-500" />
                  <span>+91 9900 8800 77</span>
               </div>
            </div>
          </div>
        </div>

        {/* --- BOTTOM BAR --- */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-600">
            © {currentYear} Dakshin Aroma Hospitality Group.
          </p>
          
          <div className="flex gap-8">
            <Link href="/privacy" className="text-[10px] font-bold uppercase tracking-widest text-neutral-600 hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="text-[10px] font-bold uppercase tracking-widest text-neutral-600 hover:text-white transition-colors">Terms</Link>
            <Link href="/accessibility" className="text-[10px] font-bold uppercase tracking-widest text-neutral-600 hover:text-white transition-colors">Accessibility</Link>
          </div>

          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 group"
          >
            Back to top 
            <span className="w-6 h-[1px] bg-emerald-500 group-hover:w-10 transition-all"></span>
          </button>
        </div>
      </div>
    </footer>
  );
}