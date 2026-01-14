import Link from 'next/link';
import Image from 'next/image';
import { Zap, ShieldCheck, Star } from 'lucide-react';

export const metadata = {
  title: "About Us - RadioFusion Global India Pvt Ltd",
  description:
    "Founded in 2025, RadioFusion Global is a technology-driven company specializing in Telecom Communication Solutions, Custom Automation, and Education Programs. Work Together, Grow Together.",
  openGraph: {
    title: "About RadioFusion Global - Building Tomorrow's Solutions Today",
    description:
      "Founded in 2025, we aim to bridge innovation with collaboration. Work Together, Grow Together.",
    images: ["/assets/images/about/banner.webp"],
  },
};

export default function About() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <Image
          src="/assets/images/about/banner.webp"
          alt="About RadioFusion Global"
          fill
          className="object-cover object-center"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-linear-to-br from-primary-900/95 via-primary-800/90 to-primary-900/95" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center px-5 py-2 rounded-full bg-white/10 border border-white/25 text-xs font-medium tracking-[0.2em] uppercase text-white/80 mb-6">
              About RadioFusion Global
            </span>
          </div>
        </div>
      </section>

      {/* Our Story & Stats */}
      <section className="py-16 md:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[3fr,2fr] items-center">
            <div className="space-y-5">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-primary-950">Our Story</h2>
              <p className="text-base sm:text-lg text-primary-700 leading-relaxed">
                With the motto <span className="font-semibold text-accent-600">&quot;Work Together, Grow Together&quot;</span>, we aim
                to bridge innovation with collaboration, delivering value to businesses, institutions, and individuals.
              </p>
              <p className="text-base sm:text-lg text-primary-700 leading-relaxed">
                Our journey has just begun, and we&apos;re committed to shaping the future of connectivity, automation, and
                learning through cutting-edge technology and strategic partnerships.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-accent-100">
                <div className="text-3xl md:text-4xl font-semibold text-primary-950 mb-1">2025</div>
                <div className="text-sm md:text-base text-accent-600 font-medium">Founded</div>
              </div>
              <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-primary-100">
                <div className="text-3xl md:text-4xl font-semibold text-primary-950 mb-1">3</div>
                <div className="text-sm md:text-base text-primary-600 font-medium">Core Services</div>
              </div>
              <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-primary-100">
                <div className="text-3xl md:text-4xl font-semibold text-primary-950 mb-1">∞</div>
                <div className="text-sm md:text-base text-primary-600 font-medium">Possibilities</div>
              </div>
              <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-accent-100">
                <div className="text-3xl md:text-4xl font-semibold text-primary-950 mb-1">1</div>
                <div className="text-sm md:text-base text-accent-600 font-medium">Unified Vision</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 md:py-28 bg-linear-to-br from-surface via-white to-primary-50/40 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block px-4 py-2 bg-primary-100 rounded-full text-primary-700 font-medium text-xs uppercase tracking-[0.2em] mb-3">
              What Drives Us
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-primary-950 mb-3">Our Foundation</h2>
            <p className="text-base sm:text-lg text-primary-700 max-w-3xl mx-auto">
              The principles that guide our every decision and drive our commitment to excellence.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl shadow-md border border-accent-100 p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-accent-50 flex items-center justify-center ring-2 ring-accent-100">
                <Zap className="w-9 h-9 text-accent-600" strokeWidth={2.2} />
              </div>
              <h3 className="text-xl font-semibold text-primary-950 mb-3">Our Mission</h3>
              <p className="text-primary-700 leading-relaxed text-sm sm:text-base">
                To deliver innovative telecom, automation, and education solutions that empower businesses and individuals to
                achieve growth through collaboration and technology.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-md border border-primary-100 p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary-50 flex items-center justify-center ring-2 ring-primary-100">
                <ShieldCheck className="w-9 h-9 text-primary-600" strokeWidth={2.2} />
              </div>
              <h3 className="text-xl font-semibold text-primary-950 mb-3">Our Vision</h3>
              <p className="text-primary-700 leading-relaxed text-sm sm:text-base">
                To be recognized globally as a trusted technology partner for telecom solutions, automation innovation, and
                real-world learning opportunities.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-md border border-accent-100 p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-accent-50 flex items-center justify-center ring-2 ring-accent-100">
                <Star className="w-9 h-9 text-accent-600" strokeWidth={2.2} />
              </div>
              <h3 className="text-xl font-semibold text-primary-950 mb-3">Our Motto</h3>
              <p className="text-accent-600 leading-relaxed text-base font-semibold">&quot;Work Together, Grow Together&quot;</p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-semibold text-primary-950 mb-3">Our Leadership</h2>
            <p className="text-base sm:text-lg text-primary-700 max-w-3xl mx-auto">
              Visionary leaders driving innovation and excellence in technology solutions.
            </p>
          </div>

          <div className="max-w-4xl mx-auto text-primary-700 text-base sm:text-lg leading-relaxed space-y-4">
            <p>
              Our leadership team brings together decades of combined experience in telecommunications, automation, and
              education technology.
            </p>
            <p>
              With a deep understanding of industry challenges and emerging opportunities, our directors guide the company
              with a focus on sustainable growth, technological innovation, and meaningful partnerships.
            </p>
            <p>
              We believe in leading by example, fostering a culture of continuous learning, and empowering our team to deliver
              exceptional results for our clients and partners.
            </p>
          </div>
        </div>
      </section>

      {/* Why RadioFusion Global */}
      <section className="py-20 md:py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-72 h-72 bg-accent-500 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary-500 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block px-4 py-2 bg-primary-50 rounded-full text-primary-700 font-medium text-xs uppercase tracking-[0.2em] mb-3">
              Why Choose Us
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-primary-950 mb-4">
              Why RadioFusion Global?
            </h2>
            <p className="text-base sm:text-lg text-primary-700 max-w-3xl mx-auto">
              Discover what sets us apart in the technology solutions landscape.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex gap-5 p-6 bg-surface rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="shrink-0">
                <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">✓</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-primary-950 mb-2">
                  Proven Expertise in Telecom Communication Solutions
                </h3>
                <p className="text-primary-700 text-sm leading-relaxed">
                  Deep technical knowledge and hands-on experience in modern telecommunications infrastructure and solutions.
                </p>
              </div>
            </div>

            <div className="flex gap-5 p-6 bg-surface rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="shrink-0">
                <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">⚙</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-primary-950 mb-2">
                  Cutting-edge Automation Tailored for Businesses
                </h3>
                <p className="text-primary-700 text-sm leading-relaxed">
                  Custom automation solutions designed to streamline operations and boost productivity across industries.
                </p>
              </div>
            </div>

            <div className="flex gap-5 p-6 bg-surface rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="shrink-0">
                <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">📚</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-primary-950 mb-2">
                  Hands-on Education &amp; Internship Programs
                </h3>
                <p className="text-primary-700 text-sm leading-relaxed">
                  Comprehensive learning opportunities that bridge the gap between academic knowledge and industry requirements.
                </p>
              </div>
            </div>

            <div className="flex gap-5 p-6 bg-surface rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="shrink-0">
                <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">↗</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-primary-950 mb-2">
                  Strong Commitment to Growth for Partners and Learners
                </h3>
                <p className="text-primary-700 text-sm leading-relaxed">
                  Dedicated to fostering long-term relationships and mutual success with all our stakeholders.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 md:py-28 bg-primary-900 overflow-hidden">
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <div className="absolute top-16 left-16 w-40 h-40 border border-white/40 rounded-full" />
          <div className="absolute bottom-16 right-16 w-56 h-56 border border-accent-400/50 rounded-full" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white mb-6">
            Let&apos;s Build the
            <span className="block bg-linear-to-r from-accent-400 to-accent-600 bg-clip-text text-transparent">
              Future Together
            </span>
          </h2>
          <p className="text-base sm:text-lg text-neutral-100/90 mb-10 max-w-3xl mx-auto leading-relaxed">
            Join us on our journey to transform technology, automation, and learning. Together, we can create impactful
            solutions for tomorrow.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-accent-500 text-white px-8 py-3 rounded-lg text-base font-medium hover:bg-accent-600 transition-colors duration-200 shadow-md"
            >
              Get Started
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center bg-transparent text-white border border-white/40 px-8 py-3 rounded-lg text-base font-medium hover:bg-white/10 transition-colors duration-200"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
