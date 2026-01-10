'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Contact() {
  const [form, setForm] = useState({ 
    name: "", 
    email: "", 
    phone: "", 
    subject: "", 
    message: "" 
  });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      setStatus("success");
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err) {
      console.error("Form submission error:", err);
      setStatus("error");
    }
  };

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-neutral-950">
        <Image
          src="/assets/images/contact/banner.webp"
          alt="Contact Us"
          fill
          className="object-cover object-center opacity-80"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/95 via-primary-950/90 to-neutral-950/95">
          <div className="max-w-7xl mx-auto h-full flex flex-col justify-between px-6 sm:px-8 lg:px-12 py-20">
            {/* Top Content */}
            <div className="max-w-3xl mt-20 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 backdrop-blur-md px-5 py-2.5 text-xs font-bold text-white shadow-lg">
                <span className="text-lg">💬</span>
                <span className="tracking-widest">LET'S CONNECT</span>
              </div>
              <h1 className="text-5xl md:text-6xl mt-10  lg:text-7xl font-extrabold text-white leading-[1.1] tracking-tight" style={{ textShadow: '0 4px 20px rgba(0, 0, 0, 0.5), 0 2px 8px rgba(0, 0, 0, 0.4)' }}>
                Get in Touch
              </h1>

            </div>

            {/* Bottom Buttons */}
            <div className="flex flex-wrap gap-4 justify-end items-end">
              <a
                href="#contact-form"
                className="inline-flex items-center justify-center rounded-xl bg-white text-primary-900 px-10 py-4 text-base font-bold shadow-2xl transition-all hover:scale-[1.03] hover:shadow-[0_10px_40px_rgba(255,255,255,0.3)]"
              >
                Send Message ↓
              </a>
              <a
                href="tel:+919258090909"
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 text-white px-10 py-4 text-base font-bold shadow-2xl transition-all hover:from-cyan-400 hover:to-teal-400 hover:scale-[1.03] hover:shadow-[0_10px_40px_rgba(6,182,212,0.5)]"
              >
                📞 Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Overview: how we can help */}
      <section className="bg-white py-12 md:py-16 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start">
            <div>
              <p className="text-xs font-semibold tracking-wide text-accent-700 uppercase">
                Contact RadioFusion Global
              </p>
              <h2 className="mt-2 text-2xl md:text-3xl font-semibold text-primary-950">
                How can we help you today?
              </h2>
              <p className="mt-3 text-sm md:text-base text-neutral-700 max-w-xl">
                Find quick answers to common questions, share feedback or suggestions, and let us know when you would like our team to call you back for a detailed discussion.
              </p>
            </div>
            <p className="text-sm md:text-base text-neutral-600 max-w-2xl">
              We respond to most messages within one business day. Choose the option that best matches what you need, or simply use the contact form below and our team will route your request to the right expert.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <a
              href="#faqs"
              className="group rounded-2xl border border-neutral-200 bg-neutral-50 px-5 py-4 text-sm md:text-base shadow-sm transition hover:bg-neutral-100 hover:border-neutral-300 hover:shadow-md flex flex-col gap-2"
            >
              <span className="text-xs font-semibold text-accent-700">Common questions</span>
              <span className="text-base font-semibold text-primary-950">Browse quick answers</span>
              <span className="text-sm text-neutral-700">
                See answers to the questions we receive most often about our services and training programs.
              </span>
              <span className="mt-1 text-xs font-semibold text-accent-700 group-hover:underline">
                View FAQs →
              </span>
            </a>

            <a
              href="#contact-form"
              className="group rounded-2xl border border-neutral-200 bg-neutral-50 px-5 py-4 text-sm md:text-base shadow-sm transition hover:bg-neutral-100 hover:border-neutral-300 hover:shadow-md flex flex-col gap-2"
            >
              <span className="text-xs font-semibold text-primary-700">Feedback & suggestions</span>
              <span className="text-base font-semibold text-primary-950">Share your thoughts</span>
              <span className="text-sm text-neutral-700">
                Use the message form to send us ideas, improvements, or comments about RadioFusion Global.
              </span>
              <span className="mt-1 text-xs font-semibold text-primary-700 group-hover:underline">
                Go to form →
              </span>
            </a>

            <a
              href="#callback"
              className="group rounded-2xl border border-neutral-200 bg-neutral-50 px-5 py-4 text-sm md:text-base shadow-sm transition hover:bg-neutral-100 hover:border-neutral-300 hover:shadow-md flex flex-col gap-2"
            >
              <span className="text-xs font-semibold text-primary-700">Request a call back</span>
              <span className="text-base font-semibold text-primary-950">Talk to our team</span>
              <span className="text-sm text-neutral-700">
                Prefer a conversation? Ask for a call back and we will connect you with the right specialist.
              </span>
              <span className="mt-1 text-xs font-semibold text-primary-700 group-hover:underline">
                See call-back details →
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Common questions */}
      <section id="faqs" className="bg-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <h2 className="text-2xl md:text-3xl font-semibold text-primary-950 mb-3">
              Common questions
            </h2>
            <p className="text-sm md:text-base text-neutral-700">
              Here are a few quick answers to topics we are asked about most frequently. If you do not see your question here, you can always send us a message.
            </p>
          </div>

          <div className="space-y-3">
            <details className="group rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm md:text-base">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <span className="font-medium text-primary-950">Which industries does RadioFusion Global work with?</span>
                <span className="text-xs text-neutral-500 group-open:hidden">Show</span>
                <span className="text-xs text-neutral-500 hidden group-open:inline">Hide</span>
              </summary>
              <p className="mt-2 text-sm text-neutral-700">
                We collaborate with organisations across telecom, industrial automation, education and training, and other technology-driven sectors where connectivity and digital solutions are critical.
              </p>
            </details>

            <details className="group rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm md:text-base">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <span className="font-medium text-primary-950">How soon can we expect a response after contacting you?</span>
                <span className="text-xs text-neutral-500 group-open:hidden">Show</span>
                <span className="text-xs text-neutral-500 hidden group-open:inline">Hide</span>
              </summary>
              <p className="mt-2 text-sm text-neutral-700">
                Our team reviews all enquiries during business hours and typically responds within one business day. For urgent matters, you can also reach us directly by phone.
              </p>
            </details>

            <details className="group rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm md:text-base">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <span className="font-medium text-primary-950">Do you offer customised solutions and training programs?</span>
                <span className="text-xs text-neutral-500 group-open:hidden">Show</span>
                <span className="text-xs text-neutral-500 hidden group-open:inline">Hide</span>
              </summary>
              <p className="mt-2 text-sm text-neutral-700">
                Yes. We frequently design tailored solutions and training modules based on the specific needs of our clients and their teams. Share your requirements and we will prepare a suitable approach.
              </p>
            </details>

            <details className="group rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm md:text-base">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <span className="font-medium text-primary-950">Can we schedule a discussion before finalising an engagement?</span>
                <span className="text-xs text-neutral-500 group-open:hidden">Show</span>
                <span className="text-xs text-neutral-500 hidden group-open:inline">Hide</span>
              </summary>
              <p className="mt-2 text-sm text-neutral-700">
                Absolutely. You can request a call back, a virtual meeting, or an in-person discussion so that we can understand your objectives and recommend the right next steps.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section id="contact-form" className="py-8 md:py-10 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1.2fr_1fr] gap-6">
            {/* Contact Form */}
            <div className="bg-white rounded-xl border border-neutral-200 shadow-sm p-4 md:p-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-accent-50 px-3 py-1 text-xs font-semibold text-accent-700 mb-2">
                Quick Response
              </div>
              <h2 className="text-lg md:text-xl font-bold text-primary-950 mb-3">
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-2.5">
                <div className="grid md:grid-cols-2 gap-2.5">
                  <div>
                    <label htmlFor="name" className="block text-xs font-semibold text-primary-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      className="w-full px-2.5 py-1.5 rounded-lg border border-neutral-200 focus:border-accent-500 focus:ring-2 focus:ring-accent-100 outline-none transition-all bg-neutral-50 focus:bg-white text-sm"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-xs font-semibold text-primary-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-neutral-200 focus:border-accent-500 focus:ring-2 focus:ring-accent-100 outline-none transition-all bg-neutral-50 focus:bg-white text-sm"
                      placeholder="+91 9258090909"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-primary-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full px-2.5 py-1.5 rounded-lg border border-neutral-200 focus:border-accent-500 focus:ring-2 focus:ring-accent-100 outline-none transition-all bg-neutral-50 focus:bg-white text-sm"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs font-semibold text-primary-700 mb-1">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-2.5 py-1.5 rounded-lg border border-neutral-200 focus:border-accent-500 focus:ring-2 focus:ring-accent-100 outline-none transition-all bg-neutral-50 focus:bg-white text-sm"
                    placeholder="e.g. General question, Feedback, Request a call back"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-primary-700 mb-1">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-neutral-200 focus:border-accent-500 focus:ring-2 focus:ring-accent-100 outline-none transition-all resize-none bg-neutral-50 focus:bg-white text-sm"
                    placeholder="Tell us more about your project or inquiry..."
                  />
                </div>

                <div className="pt-2 mt-1">
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full rounded-lg bg-neutral-900 px-5 py-3 text-base font-bold text-white shadow-md transition hover:bg-neutral-800 hover:shadow-lg disabled:opacity-60 flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-700 focus-visible:ring-offset-2"
                  >
                    {status === "loading" ? (
                      <>
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </>
                    )}
                  </button>
                </div>

                {status === "success" && (
                  <div className="p-2.5 rounded-lg border border-green-200 bg-green-50/80">
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <p className="text-xs text-green-700 font-medium">Message sent successfully!</p>
                    </div>
                  </div>
                )}
                {status === "error" && (
                  <div className="p-2.5 rounded-lg border border-red-200 bg-red-50/80">
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-red-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <p className="text-xs text-red-700 font-medium">Something went wrong. Please try again.</p>
                    </div>
                  </div>
                )}
              </form>
            </div>

            {/* Quick Info Sidebar */}
            <div className="space-y-3">

              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-200 p-3.5">
                <h3 className="text-sm font-bold text-primary-950 mb-2 flex items-center gap-2">
                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  Share Your Ideas
                </h3>
                <p className="text-xs text-blue-900 mb-2.5 leading-relaxed">
                  Got suggestions to improve our services? We'd love to hear your ideas!
                </p>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 text-sm border-2 border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none bg-white mb-2.5"
                  placeholder="Share your suggestions here..."
                ></textarea>
                <button
                  type="button"
                  className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 px-4 py-2.5 rounded-lg transition-all hover:shadow-lg"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                  Submit Suggestion
                </button>
              </div>

                            <div className="bg-white rounded-xl border border-neutral-200 shadow-sm p-4">
                <h3 className="text-sm font-bold text-primary-950 mb-2 flex items-center gap-2">
                  <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                  Website
                </h3>
                <Link href="/" className="text-xs text-primary-700 hover:text-accent-600 font-medium transition-colors block">
                  www.radiofusionglobal.com
                </Link>
              </div>

              <div className="bg-white rounded-xl border border-neutral-200 shadow-sm p-3.5">
                <h3 className="text-sm font-bold text-primary-950 mb-2.5 flex items-center gap-2">
                  <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Business Hours
                </h3>
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between items-center py-1 px-2 rounded bg-neutral-50">
                    <span className="font-semibold text-primary-950">Mon - Fri</span>
                    <span className="text-neutral-700">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center py-1 px-2 rounded bg-neutral-50">
                    <span className="font-semibold text-primary-950">Saturday</span>
                    <span className="text-neutral-700">10:00 AM - 2:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center py-1 px-2 rounded bg-neutral-50">
                    <span className="font-semibold text-primary-950">Sunday</span>
                    <span className="text-neutral-700">Closed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Map Section */}
      <section className="py-12 md:py-16 bg-white border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-4 py-1 text-xs font-semibold text-primary-800 mb-3">
              📍 Visit Us
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-primary-950 mb-3">
              Our Location
            </h2>
            <p className="text-sm md:text-base text-neutral-700 max-w-2xl mx-auto">
              Find us on the map and plan your visit. We're always happy to meet in person.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Location Details Card */}
            <div className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-2xl border border-neutral-200 p-6 md:p-8 shadow-lg">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-xl flex items-center justify-center shrink-0 shadow-md">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-primary-950 mb-1">
                    RadioFusion Global
                  </h3>
                  <p className="text-sm text-primary-700 font-medium">Technology Solutions</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-neutral-200">
                  <h4 className="text-sm font-semibold text-primary-700 mb-2 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    Address
                  </h4>
                  <p className="text-sm md:text-base text-primary-900 leading-relaxed">
                    KH No 356, Shiv Nagar Colony<br/>
                    Indira Nagar, Lucknow<br/>
                    Uttar Pradesh – 226028<br/>
                    India
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-neutral-200">
                    <h4 className="text-sm font-semibold text-primary-700 mb-2 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      Phone
                    </h4>
                    <a href="tel:+919258090909" className="text-sm md:text-base text-primary-900 hover:text-accent-600 transition-colors font-medium">
                      +91 9258090909
                    </a>
                  </div>

                  <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-neutral-200">
                    <h4 className="text-sm font-semibold text-primary-700 mb-2 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      Email
                    </h4>
                    <a href="mailto:info@radiofusionglobal.com" className="text-sm md:text-base text-primary-900 hover:text-accent-600 transition-colors font-medium">
                      info@radiofusionglobal.com
                    </a>
                  </div>
                </div>

                <a 
                  href="https://www.google.com/maps/place/Kendriya+Vidyalaya+Sangathan/@28.6280797,77.2144238,17z"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-accent-600 hover:bg-accent-700 text-white font-semibold rounded-lg transition-colors shadow-sm hover:shadow-md"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                  Get Directions
                </a>
              </div>
            </div>

            {/* Embedded Map */}
            <div className="rounded-2xl overflow-hidden shadow-lg border border-neutral-200 h-[400px] lg:h-full min-h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3560.1234567890!2d80.9534!3d26.8467!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDUwJzQ4LjEiTiA4MMKwNTcnMTIuMiJF!5e0!3m2!1sen!2sin!4v1704902400000!5m2!1sen!2sin&markers=color:red%7Clabel:R%7C26.8467,80.9534&zoom=15"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="RadioFusion Global Location Map"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
