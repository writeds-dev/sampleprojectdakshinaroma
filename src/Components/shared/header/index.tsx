"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [menuOpen]);

  const navLinks = [
    { name: "About", href: "/about" },
    { name: "Our Work", href: "/our-work" },
    { name: "Blogs", href: "/blogs" },
    { name: "Veterans", href: "/veterans" },
    { name: "Latest Update", href: "/latest-updates" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${
        scrolled
          ? "bg-white/90 backdrop-blur-lg shadow-sm py-2 border-b border-gray-100"
          : "bg-white py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 z-50">
            <Link href="/" className="block relative group">
              <div className="transform transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/shared/logo-2.webp"
                  alt="Cooking for US Logo"
                  width={140}
                  height={58}
                  className="object-contain w-auto h-auto"
                  priority
                />
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <nav className="flex items-center gap-8">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`text-sm font-medium tracking-wide transition-all duration-200 relative group py-1 ${
                      isActive ? "text-red-700" : "text-gray-600 hover:text-red-700"
                    }`}
                  >
                    {link.name}
                    <span 
                      className={`absolute bottom-0 left-0 h-0.5 bg-red-700 transition-all duration-300 ease-out ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    ></span>
                  </Link>
                );
              })}
            </nav>
            <Link
              href="/donate"
              className="bg-red-700 text-white px-7 py-2.5 rounded-full font-semibold text-sm shadow-md hover:bg-red-800 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2 group"
            >
              <span>Donate</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 transition-transform group-hover:scale-110"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </Link>
          </div>
          <div className="lg:hidden flex items-center z-50">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-gray-700 hover:text-red-700 transition-colors p-2 focus:outline-none"
              aria-label="Toggle menu"
            >
              <div className="w-6 h-5 flex flex-col justify-between relative">
                <span
                  className={`block w-full h-0.5 bg-current rounded-full transition-all duration-300 ${
                    menuOpen ? "rotate-45 translate-y-2.5" : ""
                  }`}
                ></span>
                <span
                  className={`block w-full h-0.5 bg-current rounded-full transition-opacity duration-300 ${
                    menuOpen ? "opacity-0" : "opacity-100"
                  }`}
                ></span>
                <span
                  className={`block w-full h-0.5 bg-current rounded-full transition-all duration-300 ${
                    menuOpen ? "-rotate-45 -translate-y-2" : ""
                  }`}
                ></span>
              </div>
            </button>
          </div>
        </div>
      </div>
      <div
        className={`fixed inset-0 bg-white/98 backdrop-blur-xl z-40 transition-all duration-300 ease-in-out lg:hidden flex flex-col justify-center items-center ${
          menuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <nav className="flex flex-col items-center space-y-8 p-6 w-full max-w-sm text-center">
          {navLinks.map((link, idx) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`text-2xl font-bold transition-all duration-300 transform ${
                menuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              } ${pathname === link.href ? "text-red-700" : "text-gray-800 hover:text-red-600"}`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {link.name}
            </Link>
          ))}
          
          <div 
            className={`pt-6 w-full transition-all duration-500 delay-500 ${
               menuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            <Link
              href="/donate"
              onClick={() => setMenuOpen(false)}
              className="block w-full bg-red-700 text-white py-4 rounded-full font-bold text-lg shadow-xl active:scale-95 transition-transform hover:bg-red-800"
            >
              Donate Now
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}