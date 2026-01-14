import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'RadioFusion Global | Telecom, Automation & Education Solutions',
  description: 'Founded in 2025, we collaborate, innovate, and grow with our partners. Offering telecom solutions, automation services, and education programs in Lucknow, India.',
  openGraph: {
    title: 'RadioFusion Global | Telecom, Automation & Education Solutions',
    description: 'Founded in 2025, we collaborate, innovate, and grow with our partners. Work Together, Grow Together.',
    type: 'website',
  },
};

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/assets/images/home/banner.webp"
            alt="RadioFusion Global - Innovation in Technology"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-r from-primary-900/85 via-primary-800/60 to-transparent"></div>
        </div>

        <div className="relative z-10 h-full flex items-end justify-end px-8 sm:px-12 lg:px-16 pb-20 sm:pb-24">
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up-delay-2">

            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-white/95 backdrop-blur-sm text-primary-900 px-6 py-3.5 rounded-lg text-base font-semibold hover:bg-white hover:scale-[1.02] transition-all duration-200 shadow-lg"
              
            >
              Get in Touch
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center bg-linear-to-r from-cyan-500 to-teal-500 text-white px-4 py-3.5 rounded-lg text-base font-semibold hover:from-cyan-600 hover:to-teal-600 hover:scale-[1.02] transition-all duration-200 shadow-lg"
            >
              Explore Our Services
            </Link>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white/80" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-2 lg:order-1 space-y-6">
              <div className="inline-block">
                <span className="text-accent-500 font-medium text-xs uppercase tracking-widest">About Us</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-900 leading-tight">
                Who We Are
              </h2>
              <p className="text-base sm:text-lg text-neutral-700 leading-relaxed">
                Founded in 2025, we are a startup with a clear vision – to collaborate, innovate, and grow with our partners. Our journey has just begun, and we&apos;re excited to create an impact together.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center bg-accent-500 text-white px-8 py-3 rounded-lg text-base font-medium hover:bg-accent-600 transition-colors duration-200 shadow-md"
                >
                  Read More →
                </Link>
              </div>
            </div>
            <div className="order-1 lg:order-2 relative">
              <div className="relative h-80 lg:h-125 rounded-xl overflow-hidden shadow-lg">
                <Image
                  src="/assets/images/home/about.webp"
                  alt="About us - team collaboration image"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-primary-900/20 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="py-20 lg:py-28 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-12 lg:mb-16">
            <span className="text-accent-500 font-medium text-xs uppercase tracking-widest">What We Offer</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-900 mt-3 mb-4">
              Our Services
            </h2>
            <p className="text-base sm:text-lg text-neutral-700 max-w-2xl mx-auto">
              Comprehensive solutions designed to drive your business forward
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Telecom Service */}
            <Link href="/services/telecom" className="group">
              <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-200 border border-neutral-200">
                <div className="relative h-56">
                  <Image
                    src="/assets/images/home/telecom.webp"
                    alt="Telecom Solutions icon"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-primary-900/80 via-primary-900/40 to-transparent"></div>
                  <div className="absolute bottom-5 left-5">
                    <div className="text-accent-400">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-neutral-700 mb-4 text-sm leading-relaxed">
                    Network optimization, testing, and deployment services
                  </p>
                  <span className="text-accent-500 font-medium group-hover:text-accent-600 transition-colors inline-flex items-center text-sm">
                    Explore Service
                    <svg className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>

            {/* Automation Service */}
            <Link href="/services/automation" className="group">
              <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-200 border border-neutral-200">
                <div className="relative h-56">
                  <Image
                    src="/assets/images/home/automation.webp"
                    alt="Automation Software Solutions icon"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-primary-900/80 via-primary-900/40 to-transparent"></div>
                  <div className="absolute bottom-5 left-5">
                    <div className="text-accent-400">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-neutral-700 mb-4 text-sm leading-relaxed">
                    Custom automation pipelines and intelligent tools
                  </p>
                  <span className="text-accent-500 font-medium group-hover:text-accent-600 transition-colors inline-flex items-center text-sm">
                    Explore Service
                    <svg className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>

            {/* Education Service */}
            <Link href="/services/education" className="group">
              <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-200 border border-neutral-200">
                <div className="relative h-56">
                  <Image
                    src="/assets/images/home/course.webp"
                    alt="Educational Empowerment & Training icon"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-primary-900/80 via-primary-900/40 to-transparent"></div>
                  <div className="absolute bottom-5 left-5">
                    <div className="text-accent-400">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-neutral-700 mb-4 text-sm leading-relaxed">
                    Training and internship in telecom & IT automation
                  </p>
                  <span className="text-accent-500 font-medium group-hover:text-accent-600 transition-colors inline-flex items-center text-sm">
                    Explore Service
                    <svg className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-12 lg:mb-16">
            <span className="text-accent-500 font-medium text-xs uppercase tracking-widest">Our Foundation</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-900 mt-3 mb-4">
              Core Values
            </h2>
            <p className="text-base sm:text-lg text-neutral-700 max-w-2xl mx-auto">
              The principles that drive our mission and define our culture
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            <div className="text-center">
              <div className="w-32 h-32 mx-auto mb-5 bg-linear-to-br from-accent-400 to-accent-600 rounded-full shadow-lg flex items-center justify-center transition-transform duration-200 hover:scale-105">
                <div className="relative w-24 h-24 rounded-full overflow-hidden">
                  <Image
                    src="/assets/images/home/Innovation.webp"
                    alt="Innovation"
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-primary-900 mb-2">Innovation</h3>
              <p className="text-sm text-neutral-700 leading-relaxed">
                Fresh ideas for real challenges.
              </p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 mx-auto mb-5 bg-linear-to-br from-primary-600 to-primary-800 rounded-full shadow-lg flex items-center justify-center transition-transform duration-200 hover:scale-105">
                <div className="relative w-24 h-24 rounded-full overflow-hidden">
                  <Image
                    src="/assets/images/home/Collaboration.webp"
                    alt="Collaboration"
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-primary-900 mb-2">Collaboration</h3>
              <p className="text-sm text-neutral-700 leading-relaxed">
                Growth through teamwork.
              </p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 mx-auto mb-5 bg-linear-to-br from-accent-500 to-primary-700 rounded-full shadow-lg flex items-center justify-center transition-transform duration-200 hover:scale-105">
                <div className="relative w-24 h-24 rounded-full overflow-hidden">
                  <Image
                    src="/assets/images/home/Commitment.webp"
                    alt="Commitment"
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-primary-900 mb-2">Commitment</h3>
              <p className="text-sm text-neutral-700 leading-relaxed">
                Quality in everything we do.
              </p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 mx-auto mb-5 bg-linear-to-br from-primary-500 to-accent-600 rounded-full shadow-lg flex items-center justify-center transition-transform duration-200 hover:scale-105">
                <div className="relative w-24 h-24 rounded-full overflow-hidden">
                  <Image
                    src="/assets/images/home/Growth.webp"
                    alt="Growth"
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-primary-900 mb-2">Growth</h3>
              <p className="text-sm text-neutral-700 leading-relaxed">
                Helping our partners succeed.
              </p>
            </div>
          </div>

          <div className="text-center mt-12 lg:mt-14">
            <Link
              href="/about"
              className="inline-flex items-center justify-center bg-accent-500 text-white px-8 py-3 rounded-lg text-base font-medium hover:bg-accent-600 transition-colors duration-200 shadow-md"
            >
              Learn More About Us →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-48 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/assets/images/home/cta.webp"
            alt="Call to action background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-r from-primary-900/85 to-primary-800/65"></div>
        </div>


      </section>
            {/* get in touch section */}
        <section className="relative bg-neutral-50 py-16 lg:py-20 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-900 mb-10 lg:mb-12">
            Get In Touch
          </h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-10 lg:mb-12">
            <div className="flex items-center gap-3 bg-white px-6 py-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 border border-neutral-200">
              <svg className="w-6 h-6 text-accent-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <a href="mailto:info@radiofusionglobal.com" className="text-base sm:text-lg font-medium text-primary-900 hover:text-accent-600 transition-colors">
                info@radiofusionglobal.com
              </a>
            </div>
            <div className="flex items-center gap-3 bg-white px-6 py-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 border border-neutral-200">
              <svg className="w-6 h-6 text-accent-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <a href="tel:+919258090909" className="text-base sm:text-lg font-medium text-primary-900 hover:text-accent-600 transition-colors">
                +91 9258090909
              </a>
            </div>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-accent-500 text-white px-8 py-3 rounded-lg text-base font-medium hover:bg-accent-600 transition-colors duration-200 shadow-md"
          >
            Go to Contact Page
          </Link>
        </div>
        </section>
    </>
  );
}



