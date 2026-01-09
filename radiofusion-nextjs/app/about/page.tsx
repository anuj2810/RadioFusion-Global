import Link from 'next/link';
import Image from 'next/image';
import { Zap, Users, ShieldCheck, Star, Eye, Quote } from 'lucide-react';

export const metadata = {
  title: "About Us - RadioFusion Global India Pvt Ltd",
  description: "Founded in 2025, RadioFusion Global is a technology-driven company specializing in Telecom Communication Solutions, Custom Automation, and Education Programs. Work Together, Grow Together.",
  openGraph: {
    title: "About RadioFusion Global - Building Tomorrow's Solutions Today",
    description: "Founded in 2025, we aim to bridge innovation with collaboration. Work Together, Grow Together.",
    images: ["/assets/images/about/banner.webp"],
  },
};

export default function About() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <Image
          src="/assets/images/about/banner.webp"
          alt="About RadioFusion Global"
          fill
          className="object-cover object-center"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/95 via-primary-800/90 to-primary-900/95"></div>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-32 h-32 border-2 border-white rounded-full animate-pulse"></div>
          <div className="absolute bottom-32 right-32 w-24 h-24 border-2 border-accent-400 rounded-full animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/3 w-16 h-16 border-2 border-white rounded-full animate-pulse delay-2000"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <span className="inline-block px-6 py-3 bg-accent-500/20 backdrop-blur-sm rounded-full text-accent-300 font-semibold text-sm uppercase tracking-wider mb-8 border border-accent-400/30">
                About RadioFusion Global
              </span>
            </div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-tight">
              Building Tomorrow's
              <span className="block bg-gradient-to-r from-accent-400 to-accent-600 bg-clip-text text-transparent">
                Solutions Today
              </span>
            </h1>
            <p className="text-2xl md:text-3xl text-white/90 mb-12 font-light">
              Work Together, Grow Together
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/services"
                className="inline-block bg-accent-500 text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-accent-600 transform hover:scale-105 transition-all duration-300 shadow-2xl"
              >
                Explore Our Services →
              </Link>
              <Link
                href="/contact"
                className="inline-block bg-white/10 backdrop-blur-md text-white border-2 border-white/30 px-10 py-4 rounded-full text-lg font-semibold hover:bg-white/20 transform hover:scale-105 transition-all duration-300"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-24 md:py-32 bg-gradient-to-b from-primary-50 via-white to-primary-50 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 20px 20px, #1a2332 2px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-6 py-2 bg-accent-50 rounded-full text-accent-600 font-semibold text-sm uppercase tracking-wider mb-4">
              Our Journey
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-950 mb-6">
              Pioneering Innovation Since 2025
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="space-y-6 text-lg text-primary-700 leading-relaxed">
              <p className="text-xl">
                Founded in <strong className="text-primary-900">2025</strong>, <strong className="text-primary-900">RadioFusion Global India Pvt Ltd</strong> is a technology-driven company specializing in 
                Telecom Communication Solutions, Custom Automation, and Education Programs.
              </p>
              <p>
                With the motto <strong className="text-accent-600 text-2xl">"Work Together, Grow Together,"</strong> we aim to bridge innovation with collaboration, 
                delivering value to businesses, institutions, and individuals.
              </p>
              <p>
                Our journey has just begun, and we're committed to shaping the future of connectivity, 
                automation, and learning through cutting-edge technology and strategic partnerships.
              </p>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white rounded-3xl p-8 text-primary-900 text-center shadow-xl border border-accent-100 transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">
                  <div className="flex flex-col items-center mb-3">
                    <div className="w-16 h-16 rounded-full bg-accent-50 flex items-center justify-center mb-4 shadow-sm ring-2 ring-accent-200">
                      <svg className="w-9 h-9 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3M5 11h14M5 21h14M7 11v10m10-10v10" />
                      </svg>
                    </div>
                    <div className="text-5xl font-extrabold leading-none tracking-tight">2025</div>
                  </div>
                  <div className="text-accent-600 font-semibold text-lg">Founded</div>
                </div>

                <div className="bg-white rounded-3xl p-8 text-primary-900 text-center shadow-xl border border-primary-100 transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">
                  <div className="flex flex-col items-center mb-3">
                    <div className="w-16 h-16 rounded-full bg-primary-50 flex items-center justify-center mb-4 shadow-sm ring-2 ring-primary-200">
                      <svg className="w-9 h-9 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7h16M4 12h10M4 17h7" />
                      </svg>
                    </div>
                    <div className="text-5xl font-extrabold leading-none tracking-tight">3</div>
                  </div>
                  <div className="text-primary-600 font-semibold text-lg">Core Services</div>
                </div>

                <div className="bg-white rounded-3xl p-8 text-primary-900 text-center shadow-xl border border-primary-100 transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">
                  <div className="flex flex-col items-center mb-3">
                    <div className="w-16 h-16 rounded-full bg-primary-50 flex items-center justify-center mb-4 shadow-sm ring-2 ring-primary-200">
                      <svg className="w-9 h-9 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6a6 6 0 100 12 6 6 0 000-12zm-3 6h6" />
                      </svg>
                    </div>
                    <div className="text-5xl font-extrabold leading-none tracking-tight">∞</div>
                  </div>
                  <div className="text-primary-600 font-semibold text-lg">Possibilities</div>
                </div>

                <div className="bg-white rounded-3xl p-8 text-primary-900 text-center shadow-xl border border-accent-100 transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">
                  <div className="flex flex-col items-center mb-3">
                    <div className="w-16 h-16 rounded-full bg-accent-50 flex items-center justify-center mb-4 shadow-sm ring-2 ring-accent-200">
                      <svg className="w-9 h-9 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5l7 7-7 7-7-7 7-7z" />
                      </svg>
                    </div>
                    <div className="text-5xl font-extrabold leading-none tracking-tight">1</div>
                  </div>
                  <div className="text-accent-600 font-semibold text-lg">Unified Vision</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Foundation */}
      <section className="py-24 md:py-32 bg-gradient-to-br from-surface via-white to-primary-50/30 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="inline-block px-6 py-2 bg-primary-100 rounded-full text-primary-700 font-semibold text-sm uppercase tracking-wider mb-4">
              What Drives Us
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-950 mb-6">
              Our Foundation
            </h2>
            <p className="text-xl text-primary-700 max-w-3xl mx-auto">
              The principles that guide our every decision and drive our commitment to excellence.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            <div className="group relative bg-gradient-to-br from-white to-accent-50 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border-2 border-accent-100">
              <div className="absolute inset-0 bg-gradient-to-br from-accent-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative p-10">
                <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-white shadow-[0_18px_45px_rgba(15,23,42,0.12)] ring-4 ring-accent-100 flex items-center justify-center transform group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-500">
                  <Zap className="w-12 h-12 text-accent-600" strokeWidth={2.4} />
                </div>
                <h3 className="text-2xl font-bold text-primary-950 mb-4 text-center">Our Mission</h3>
                <p className="text-primary-700 leading-relaxed text-center text-lg">
                  To deliver innovative telecom, automation, and education solutions that empower 
                  businesses and individuals to achieve growth through collaboration and technology.
                </p>
              </div>
            </div>

            <div className="group relative bg-gradient-to-br from-white to-primary-50 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border-2 border-primary-100">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative p-10">
                <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-white shadow-[0_18px_45px_rgba(15,23,42,0.12)] ring-4 ring-primary-100 flex items-center justify-center transform group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-500">
                  <Eye className="w-12 h-12 text-primary-600" strokeWidth={2.4} />
                </div>
                <h3 className="text-2xl font-bold text-primary-950 mb-4 text-center">Our Vision</h3>
                <p className="text-primary-700 leading-relaxed text-center text-lg">
                  To be recognized globally as a trusted technology partner for telecom solutions, 
                  automation innovation, and real-world learning opportunities.
                </p>
              </div>
            </div>

            <div className="group relative bg-gradient-to-br from-white to-accent-50 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border-2 border-accent-100">
              <div className="absolute inset-0 bg-gradient-to-br from-accent-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative p-10">
                <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-white shadow-[0_18px_45px_rgba(15,23,42,0.12)] ring-4 ring-accent-100 flex items-center justify-center transform group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-500">
                  <Quote className="w-12 h-12 text-accent-600" strokeWidth={2.4} />
                </div>
                <h3 className="text-2xl font-bold text-primary-950 mb-4 text-center">Our Motto</h3>
                <p className="text-accent-600 leading-relaxed text-center text-2xl font-bold">
                  "Work Together, Grow Together"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-24 md:py-32 bg-gradient-to-b from-primary-50 via-white to-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="inline-block px-6 py-2 bg-accent-50 rounded-full text-accent-600 font-semibold text-sm uppercase tracking-wider mb-4">
              What We Stand For
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-950 mb-6">
              Our Core Values
            </h2>
            <p className="text-xl text-primary-700 max-w-3xl mx-auto">
              The fundamental beliefs that shape our culture and drive our success.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="w-40 h-40 mx-auto mb-8 bg-gradient-to-br from-accent-100 to-accent-300 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all duration-300">
                <Zap className="w-20 h-20 text-primary-900" strokeWidth={2.6} />
              </div>
              <h3 className="text-2xl font-bold text-primary-950 mb-3">Innovation</h3>
              <p className="text-primary-700 text-lg">
                Fresh ideas for real challenges
              </p>
            </div>

            <div className="text-center group">
              <div className="w-40 h-40 mx-auto mb-8 bg-gradient-to-br from-primary-100 to-primary-300 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all duration-300">
                <Users className="w-20 h-20 text-primary-900" strokeWidth={2.6} />
              </div>
              <h3 className="text-2xl font-bold text-primary-950 mb-3">Collaboration</h3>
              <p className="text-primary-700 text-lg">
                Growth through teamwork
              </p>
            </div>

            <div className="text-center group">
              <div className="w-40 h-40 mx-auto mb-8 bg-gradient-to-br from-accent-100 to-primary-200 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all duration-300">
                <ShieldCheck className="w-20 h-20 text-primary-900" strokeWidth={2.6} />
              </div>
              <h3 className="text-2xl font-bold text-primary-950 mb-3">Integrity</h3>
              <p className="text-primary-700 text-lg">
                Transparency and trust in everything
              </p>
            </div>

            <div className="text-center group">
              <div className="w-40 h-40 mx-auto mb-8 bg-gradient-to-br from-primary-100 to-accent-300 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all duration-300">
                <Star className="w-20 h-20 text-primary-900" strokeWidth={2.6} />
              </div>
              <h3 className="text-2xl font-bold text-primary-950 mb-3">Excellence</h3>
              <p className="text-primary-700 text-lg">
                Quality in every solution
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-950 mb-4">
              Our Leadership
            </h2>
            <p className="text-lg text-primary-700 max-w-3xl mx-auto">
              Visionary leaders driving innovation and excellence in technology solutions.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-primary-950 mb-6 text-center">Leadership Vision</h3>
            <div className="space-y-6 text-lg text-primary-700 leading-relaxed">
              <p>
                Our leadership team brings together decades of combined experience in telecommunications, 
                automation, and education technology.
              </p>
              <p>
                With a deep understanding of industry challenges and emerging opportunities, our directors 
                guide the company with a focus on sustainable growth, technological innovation, and 
                meaningful partnerships.
              </p>
              <p>
                We believe in leading by example, fostering a culture of continuous learning, and 
                empowering our team to deliver exceptional results for our clients and partners.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why RadioFusion Global */}
      <section className="py-24 md:py-32 bg-gradient-to-br from-primary-50 via-white to-surface relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-500 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="inline-block px-6 py-2 bg-primary-100 rounded-full text-primary-700 font-semibold text-sm uppercase tracking-wider mb-4">
              Why Choose Us
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-950 mb-6">
              Why RadioFusion Global?
            </h2>
            <p className="text-xl text-primary-700 max-w-3xl mx-auto">
              Discover what sets us apart in the technology solutions landscape.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            <div className="flex gap-6 p-6 bg-surface rounded-xl hover:shadow-xl transition-all duration-300">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary-950 mb-3">
                  Proven Expertise in Telecom Communication Solutions
                </h3>
                <p className="text-primary-700">
                  Deep technical knowledge and hands-on experience in modern telecommunications 
                  infrastructure and solutions.
                </p>
              </div>
            </div>

            <div className="flex gap-6 p-6 bg-surface rounded-xl hover:shadow-xl transition-all duration-300">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary-950 mb-3">
                  Cutting-edge Automation Tailored for Businesses
                </h3>
                <p className="text-primary-700">
                  Custom automation solutions designed to streamline operations and boost productivity 
                  across industries.
                </p>
              </div>
            </div>

            <div className="flex gap-6 p-6 bg-surface rounded-xl hover:shadow-xl transition-all duration-300">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary-950 mb-3">
                  Hands-on Education & Internship Programs
                </h3>
                <p className="text-primary-700">
                  Comprehensive learning opportunities that bridge the gap between academic knowledge 
                  and industry requirements.
                </p>
              </div>
            </div>

            <div className="flex gap-6 p-6 bg-surface rounded-xl hover:shadow-xl transition-all duration-300">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary-950 mb-3">
                  Strong Commitment to Growth for Partners and Learners
                </h3>
                <p className="text-primary-700">
                  Dedicated to fostering long-term relationships and mutual success with all our 
                  stakeholders.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 md:py-40 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 border-2 border-white rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 border-2 border-accent-400 rounded-full animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-2 border-white rounded-full animate-pulse delay-2000"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8">
            Let's Build the
            <span className="block bg-gradient-to-r from-accent-400 to-accent-600 bg-clip-text text-transparent">
              Future Together
            </span>
          </h2>
          <p className="text-xl sm:text-2xl text-neutral-100 mb-12 max-w-3xl mx-auto leading-relaxed">
            Join us on our journey to transform technology, automation, and learning. 
            Together, we can create impactful solutions for tomorrow.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-block bg-accent-500 text-white px-12 py-5 rounded-full text-xl font-semibold hover:bg-accent-600 transform hover:scale-105 transition-all duration-300 shadow-2xl"
            >
              Get Started →
            </Link>
            <Link
              href="/services"
              className="inline-block bg-white/10 backdrop-blur-md text-white border-2 border-white/30 px-12 py-5 rounded-full text-xl font-semibold hover:bg-white/20 transform hover:scale-105 transition-all duration-300"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
