'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  
  const isActive = (path: string): boolean => pathname === path || (path !== '/' && pathname.startsWith(path));
  
  const navLinkClass = (path: string): string => {
    return isActive(path)
      ? 'text-primary-700 font-semibold border-b-2 border-primary-600 pb-1'
      : 'text-neutral-700 hover:text-primary-600 font-medium pb-1 transition-colors duration-200';
  };

  const mobileNavLinkClass = (path: string): string => {
    return isActive(path)
      ? 'text-white bg-primary-600 font-semibold py-3 px-4 rounded-md'
      : 'text-neutral-700 hover:text-primary-600 hover:bg-neutral-100 font-medium py-3 px-4 rounded-md transition-colors duration-200';
  };

  return (
    <header className="bg-white border-b border-neutral-200 sticky top-0 z-50 shadow-sm">
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="relative">
            <Image 
              src="/logo.webp" 
              alt="RadioFusion Global Logo" 
              width={48}
              height={48}
              className="w-10 h-10 sm:w-12 sm:h-12 object-contain shrink-0 transition-transform duration-200 group-hover:scale-105"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="hidden sm:inline text-xl md:text-2xl font-bold text-primary-900">
              RadioFusion Global
            </span>
            <span className="sm:hidden text-lg font-bold text-primary-900">
              RFG
            </span>
            <span className="hidden sm:inline text-xs text-neutral-600 font-medium">Technology Solutions</span>
          </div>
        </Link>
        <nav className="hidden md:flex space-x-8" aria-label="Primary">
          <Link href="/" className={navLinkClass('/')}>
            Home
          </Link>
          <Link href="/about" className={navLinkClass('/about')}>
            About
          </Link>
          <Link href="/services" className={navLinkClass('/services')}>
            Services
          </Link>
          <Link href="/courses" className={navLinkClass('/courses')}>
            Courses
          </Link>
          <Link href="/contact" className={navLinkClass('/contact')}>
            Contact
          </Link>
        </nav>
        <button 
          type="button"
          className="md:hidden p-2.5 rounded-md bg-primary-600 text-white hover:bg-primary-700 transition-colors duration-200 shadow-sm" 
          onClick={() => setOpen(!open)} 
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d={open ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
          </svg>
        </button>
      </div>
      {open && (
        <div id="mobile-nav" className="md:hidden bg-white border-t border-neutral-200 shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col space-y-2">
            <Link href="/" onClick={() => setOpen(false)} className={mobileNavLinkClass('/')}>
              Home
            </Link>
            <Link href="/about" onClick={() => setOpen(false)} className={mobileNavLinkClass('/about')}>
              About
            </Link>
            <Link href="/services" onClick={() => setOpen(false)} className={mobileNavLinkClass('/services')}>
              Services
            </Link>
            <Link href="/courses" onClick={() => setOpen(false)} className={mobileNavLinkClass('/courses')}>
              Courses
            </Link>
            <Link href="/contact" onClick={() => setOpen(false)} className={mobileNavLinkClass('/contact')}>
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
