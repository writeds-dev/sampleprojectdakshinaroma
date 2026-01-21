"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ShoppingBag, Search, Menu, X, Instagram, Facebook } from "lucide-react";

export default function ModernPremiumHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "The Menu", href: "/menu" },
    { name: "Our Story", href: "/about" },
    { name: "Experience", href: "/experience" },
    { name: "Gallery", href: "/gallery" },
  ];

  return (
    <>
      <header 
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
          scrolled 
            ? "bg-white/80 backdrop-blur-md py-3 border-b border-gray-100 shadow-sm" 
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex justify-between items-center">
          
          {/* --- LEFT: MAIN NAV --- */}
          <nav className="hidden lg:flex items-center gap-8 flex-1">
            {navLinks.slice(0, 2).map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className="relative text-[11px] font-bold uppercase tracking-widest text-black group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-black transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          {/* --- CENTER: LOGO --- */}
          <div className="flex-shrink-0">
            <Link href="/" className="block">
              <div className={`relative transition-all duration-500 ${scrolled ? 'w-20 h-10' : 'w-24 h-12'}`}>
                <Image
                  src="/shared/100.png"
                  alt="Dakshin Aroma"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </Link>
          </div>

          {/* --- RIGHT: ACTIONS --- */}
          <div className="flex items-center justify-end gap-5 lg:gap-8 flex-1">
            <div className="hidden md:flex items-center gap-5">
              <button className="hover:opacity-60 transition-opacity">
                <Search className="w-4 h-4" />
              </button>
              <Link href="/cart" className="relative hover:opacity-60 transition-opacity">
                <ShoppingBag className="w-4 h-4" />
                <span className="absolute -top-2 -right-2 text-[8px] bg-black text-white w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  0
                </span>
              </Link>
            </div>

            <Link
              href="/book"
              className="px-6 py-2.5 bg-black text-white rounded-full transition-all hover:bg-neutral-800 hover:shadow-lg active:scale-95"
            >
              <span className="text-[10px] font-bold uppercase tracking-widest">Reserve</span>
            </Link>

            <button 
              onClick={() => setMenuOpen(true)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors lg:ml-2"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* --- MODERN FULL-SCREEN OVERLAY --- */}
      <div 
        className={`fixed inset-0 z-[120] transition-all duration-700 ease-[cubic-bezier(0.85,0,0.15,1)] ${
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        {/* Backdrop blur layer */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
        
        {/* Menu Content Panel */}
        <div className={`absolute top-0 right-0 h-full w-full md:w-[450px] bg-white shadow-2xl transition-transform duration-700 ease-[cubic-bezier(0.85,0,0.15,1)] ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}>
          <div className="p-8 h-full flex flex-col">
            <div className="flex justify-between items-center mb-16">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400">Navigation</span>
              <button 
                onClick={() => setMenuOpen(false)}
                className="p-2 border border-gray-100 rounded-full hover:bg-black hover:text-white transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-6">
              {navLinks.concat([{name: "Contact", href: "/contact"}]).map((link, idx) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-baseline gap-4"
                >
                  <span className="text-gray-300 text-sm font-mono">0{idx + 1}</span>
                  <span className="text-4xl font-bold tracking-tight group-hover:translate-x-3 transition-transform duration-300">
                    {link.name}
                  </span>
                </Link>
              ))}
            </nav>

            <div className="mt-auto pt-10 border-t border-gray-100">
              <div className="flex gap-4 mb-6">
                <Instagram className="w-5 h-5 cursor-pointer hover:text-orange-600 transition-colors" />
                <Facebook className="w-5 h-5 cursor-pointer hover:text-blue-600 transition-colors" />
              </div>
              <p className="text-[10px] uppercase tracking-widest text-gray-400">
                123 Culinary Road, Food District <br />
                reservations@dakshinaroma.com
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}