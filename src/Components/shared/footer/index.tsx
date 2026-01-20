"use client";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa"; 
import Link from "next/link";
import Image from "next/image";

export default function CookingFooter() {
  
  return (
    <>
      <footer className="bg-black text-white pt-20 pb-4 relative">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <Link href="/" aria-label="footer-logo" className="block">
                <Image
                  width={150}
                  height={62}
                  src="/shared/logo-2.webp" 
                  alt="Cooking-for-cause-logo"
                  className="object-contain"
                />
              </Link>
              <p className="mt-4 text-gray-400 text-sm">
                Cooking for a Cause: Nourishing communities and supporting our veterans, one meal at a time.
              </p>
              
              {/* Social Icons */}
              <div className="flex space-x-3 mt-4">
                <Link
                  target="_blank"
                  href="https://www.instagram.com/"
                  className="cursor-pointer w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 hover:bg-white hover:text-black transition-all duration-300"
                >
                  <FaInstagram className="text-sm" />
                </Link>
                <Link
                  target="_blank"
                  href="https://m.facebook.com/"
                  className="cursor-pointer w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 hover:bg-white hover:text-black transition-all duration-300"
                >
                  <FaFacebook className="text-sm" />
                </Link>
                <Link
                    target="_blank"
                    href="https://twitter.com/"
                    className="cursor-pointer w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 hover:bg-white hover:text-black transition-all duration-300"
                  >
                    <FaTwitter className="text-sm" />
                  </Link>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4 text-orange-500">Quick Links</h3>
              <ul className="space-y-2 footer-menu-links">
                <li className="mb-2">
                    <Link href="/" className="text-gray-400 hover:text-white transition-colors">Home</Link>
                </li>
                <li className="mb-2">
                    <Link href="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link>
                </li>
                <li className="mb-2">
                    <Link href="/donate" className="text-white font-bold hover:text-orange-400 transition-colors">
                        Donate Now ❤️
                    </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4 text-orange-500">Our Work</h3>
              <ul className="space-y-2 footer-menu-links">
                <li className="mb-2">
                    <Link href="/blogs" className="text-gray-400 hover:text-white transition-colors">Blogs & Stories</Link>
                </li>
                <li className="mb-2">
                    <Link href="/veterans" className="text-gray-400 hover:text-white transition-colors">Veterans Support</Link>
                </li>
                <li className="mb-2">
                    <Link href="/latest-update" className="text-gray-400 hover:text-white transition-colors">Latest Updates</Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4 text-orange-500">Get in Touch</h3>
              <p className="text-gray-400 mb-3 text-sm">
                Have questions or want to volunteer? Reach out to us.
              </p>
            </div>

          </div>
          <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs">
            <p>© {new Date().getFullYear()} Cooking for Cause. All rights reserved.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
              <span>|</span>
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}