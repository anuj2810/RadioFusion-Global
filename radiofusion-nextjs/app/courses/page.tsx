'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Courses() {
  const [form, setForm] = useState({ name: "", email: "" });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setStatus("success");
      setForm({ name: "", email: "" });
    } catch (err) {
      console.error("Subscription error:", err);
      setStatus("error");
    }
  };

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] md:h-[80vh] overflow-hidden">
        <Image
          src="/assets/images/course/banner.webp"
          alt="Our Courses"
          fill
          className="object-cover object-center"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-950/92 via-primary-800/75 to-transparent">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
            <div className="max-w-3xl">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-7 tracking-tight leading-tight">
                Professional Training Programs
              </h1>
              <p className="text-2xl md:text-3xl text-white/95 font-light leading-relaxed">
                Empower yourself with industry-relevant skills
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Coming Soon Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-primary-50 via-white to-primary-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="relative h-72 md:h-[28rem] mb-16 rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/assets/images/course/banner1.webp"
              alt="Empowering future"
              fill
              className="object-cover"
            />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-primary-950 mb-7 tracking-tight">
            Exciting Courses Coming Soon!
          </h2>
          <p className="text-xl md:text-2xl text-primary-700 mb-14 leading-relaxed max-w-3xl mx-auto">
            We're developing comprehensive training programs in telecommunications, automation, and software development. 
            Be the first to know when our courses launch!
          </p>

          {/* Email Subscription Form */}
          <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-xl p-10">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 tracking-tight">
              Stay Updated
            </h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full px-6 py-5 text-lg rounded-lg border-2 border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email Address"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full px-6 py-5 text-lg rounded-lg border-2 border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full bg-gradient-to-r from-primary-600 to-accent-600 text-white px-8 py-5 rounded-lg text-lg font-bold hover:shadow-xl transition-all duration-300 hover:scale-[1.02] disabled:opacity-50"
              >
                {status === "loading" ? "Subscribing..." : "Notify Me"}
              </button>
              {status === "success" && (
                <p className="text-green-600 font-semibold text-lg">Thank you! We'll notify you when courses launch.</p>
              )}
              {status === "error" && (
                <p className="text-red-600 font-semibold text-lg">Something went wrong. Please try again.</p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Course Categories Preview */}
      <section className="py-20 md:py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-950 mb-6 tracking-tight">
              Upcoming Course Categories
            </h2>
            <p className="text-xl text-primary-700 max-w-2xl mx-auto leading-relaxed">
              Discover specialized training programs designed to advance your career
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              { title: "Telecommunications", desc: "Master network optimization, testing, and deployment", icon: "M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" },
              { title: "Automation & AI", desc: "Learn Python, automation, and AI integration", icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" },
              { title: "Software Development", desc: "Build modern applications with cutting-edge technologies", icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" }
            ].map((category, index) => (
              <div key={index} className="group bg-gradient-to-br from-white to-primary-50 rounded-2xl p-10 shadow-xl border-2 border-primary-100 text-center hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                <div className="w-20 h-20 mx-auto mb-7 bg-gradient-to-br from-primary-600 to-accent-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={category.icon} />
                  </svg>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-primary-950 mb-5 tracking-tight">{category.title}</h3>
                <p className="text-lg text-primary-600 leading-relaxed">{category.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-7 tracking-tight leading-tight">
            Need Custom Training?
          </h2>
          <p className="text-xl md:text-2xl text-white/95 mb-12 leading-relaxed font-light">
            We can create tailored training programs for your organization
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center bg-white text-primary-900 px-12 py-6 rounded-lg text-xl font-bold hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]"
          >
            Contact Us →
          </Link>
        </div>
      </section>
    </main>
  );
}
