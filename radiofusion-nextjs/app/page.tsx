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
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/assets/images/home/banner.webp"
            alt="RadioFusion Global - Innovation in Technology"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 via-primary-800/70 to-transparent"></div>
        </div>

        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center animate-fade-in-up-delay-2">
            <Link
              href="/services"
              className="inline-block bg-accent-500 text-white px-8 sm:px-10 py-4 rounded-full text-base sm:text-lg font-semibold hover:bg-accent-600 transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl"
            >
              Explore Our Services
            </Link>
            <Link
              href="/contact"
              className="inline-block bg-white/10 backdrop-blur-md text-white border-2 border-white/30 px-8 sm:px-10 py-4 rounded-full text-base sm:text-lg font-semibold hover:bg-white/20 transform hover:scale-105 transition-all duration-300"
            >
              Get in Touch
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-8 h-8 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-24 bg-gradient-to-b from-white to-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 space-y-8">
              <div className="inline-block">
                <span className="text-accent-500 font-semibold text-sm uppercase tracking-wider">About Us</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold text-primary-900 leading-tight">
                Who We Are
              </h2>
              <p className="text-lg text-neutral-600 leading-relaxed">
                Founded in 2025, we are a startup with a clear vision – to collaborate, innovate, and grow with our partners. Our journey has just begun, and we're excited to create an impact together.
              </p>
              <div className="pt-4">
                <Link
                  href="/about"
                  className="inline-block bg-accent-500 text-white px-8 py-4 rounded-lg text-base font-semibold hover:bg-accent-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Read More →
                </Link>
              </div>
            </div>
            <div className="order-1 lg:order-2 relative">
              <div className="relative h-96 lg:h-[550px] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/assets/images/home/about.webp"
                  alt="About us - team collaboration image"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/30 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="py-24 bg-gradient-to-b from-primary-50 via-white to-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-accent-500 font-semibold text-sm uppercase tracking-wider">What We Offer</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-primary-900 mt-4 mb-6">
              Our Services
            </h2>
            <p className="text-lg text-neutral-600 max-w-3xl mx-auto">
              Comprehensive solutions designed to drive your business forward
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Telecom Service */}
            <Link href="/services/telecom" className="group">
              <div className="bg-gradient-to-br from-white to-accent-50 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-accent-100">
                <div className="relative h-72">
                  <Image
                    src="/assets/images/home/telecom.webp"
                    alt="Telecom Solutions icon"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 via-primary-900/50 to-transparent"></div>
                  <div className="absolute bottom-6 left-6">
                    <div className="text-accent-400 mb-2">
                      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-neutral-600 mb-4 text-base">
                    Network optimization, testing, and deployment services
                  </p>
                  <span className="text-accent-500 font-semibold group-hover:text-accent-600 transition-colors inline-flex items-center text-base">
                    Explore Service
                    <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>

            {/* Automation Service */}
            <Link href="/services/automation" className="group">
              <div className="bg-gradient-to-br from-white to-primary-50 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-primary-100">
                <div className="relative h-72">
                  <Image
                    src="/assets/images/home/automation.webp"
                    alt="Automation Software Solutions icon"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 via-primary-900/50 to-transparent"></div>
                  <div className="absolute bottom-6 left-6">
                    <div className="text-accent-400 mb-2">
                      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-neutral-600 mb-4 text-base">
                    Custom automation pipelines and intelligent tools
                  </p>
                  <span className="text-accent-500 font-semibold group-hover:text-accent-600 transition-colors inline-flex items-center text-base">
                    Explore Service
                    <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>

            {/* Education Service */}
            <Link href="/services/education" className="group">
              <div className="bg-gradient-to-br from-white to-secondary-50 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-secondary-100">
                <div className="relative h-72">
                  <Image
                    src="/assets/images/home/course.webp"
                    alt="Educational Empowerment & Training icon"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 via-primary-900/50 to-transparent"></div>
                  <div className="absolute bottom-6 left-6">
                    <div className="text-accent-400 mb-2">
                      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-neutral-600 mb-4 text-base">
                    Training and internship in telecom & IT automation
                  </p>
                  <span className="text-accent-500 font-semibold group-hover:text-accent-600 transition-colors inline-flex items-center text-base">
                    Explore Service
                    <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
      <section className="py-24 bg-gradient-to-b from-surface to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-accent-500 font-semibold text-sm uppercase tracking-wider">Our Foundation</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-primary-900 mt-4 mb-6">
              Core Values
            </h2>
            <p className="text-lg text-neutral-600 max-w-3xl mx-auto">
              The principles that drive our mission and define our culture
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="text-center">
              <div className="w-40 h-40 mx-auto mb-6 bg-gradient-to-br from-accent-400 to-accent-600 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all duration-300">
                <div className="relative w-32 h-32 rounded-full overflow-hidden shadow-xl">
                  <Image
                    src="/assets/images/home/Innovation.webp"
                    alt="Innovation"
                    fill
                    sizes="128px"
                    className="object-cover"
                  />
                </div>
              </div>
              <h3 className="text-xl font-bold text-primary-900 mb-3">Innovation</h3>
              <p className="text-neutral-600">
                Fresh ideas for real challenges.
              </p>
            </div>

            <div className="text-center">
              <div className="w-40 h-40 mx-auto mb-6 bg-gradient-to-br from-primary-600 to-primary-800 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all duration-300">
                <div className="relative w-32 h-32 rounded-full overflow-hidden shadow-xl">
                  <Image
                    src="/assets/images/home/Collaboration.webp"
                    alt="Collaboration"
                    fill
                    sizes="128px"
                    className="object-cover"
                  />
                </div>
              </div>
              <h3 className="text-xl font-bold text-primary-900 mb-3">Collaboration</h3>
              <p className="text-neutral-600">
                Growth through teamwork.
              </p>
            </div>

            <div className="text-center">
              <div className="w-40 h-40 mx-auto mb-6 bg-gradient-to-br from-accent-500 to-primary-700 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all duration-300">
                <div className="relative w-32 h-32 rounded-full overflow-hidden shadow-xl">
                  <Image
                    src="/assets/images/home/Commitment.webp"
                    alt="Commitment"
                    fill
                    sizes="128px"
                    className="object-cover"
                  />
                </div>
              </div>
              <h3 className="text-xl font-bold text-primary-900 mb-3">Commitment</h3>
              <p className="text-neutral-600">
                Quality in everything we do.
              </p>
            </div>

            <div className="text-center">
              <div className="w-40 h-40 mx-auto mb-6 bg-gradient-to-br from-primary-500 to-accent-600 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all duration-300">
                <div className="relative w-32 h-32 rounded-full overflow-hidden shadow-xl">
                  <Image
                    src="/assets/images/home/Growth.webp"
                    alt="Growth"
                    fill
                    sizes="128px"
                    className="object-cover"
                  />
                </div>
              </div>
              <h3 className="text-xl font-bold text-primary-900 mb-3">Growth</h3>
              <p className="text-neutral-600">
                Helping our partners succeed.
              </p>
            </div>
          </div>

          <div className="text-center mt-16">
            <Link
              href="/about"
              className="inline-block bg-accent-500 text-white px-10 py-4 rounded-lg text-base font-semibold hover:bg-accent-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Learn More About Us →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-60 mx-auto overflow-hidden">
        <div className="absolute inset-0 z-0 radius-2xl">
          <Image
            src="/assets/images/home/cta.webp"
            alt="Call to action background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 to-primary-800/70"></div>
        </div>


      </section>
            {/* get in touch section */}
        <section className="relative bg-gradient-to-b from-primary-50 via-white to-primary-50 py-20 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-900 mb-12">
            Get In Touch
          </h2>
          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center mb-12">
            <div className="flex items-center gap-4 bg-primary-50 px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <svg className="w-8 h-8 text-accent-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <a href="mailto:info@radiofusionglobal.com" className="text-xl font-semibold text-primary-900 hover:text-accent-600 transition-colors">
                info@radiofusionglobal.com
              </a>
            </div>
            <div className="flex items-center gap-4 bg-primary-50 px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <svg className="w-8 h-8 text-accent-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <a href="tel:+919258090909" className="text-xl font-semibold text-primary-900 hover:text-accent-600 transition-colors">
                +91 9258090909
              </a>
            </div>
          </div>
          <Link
            href="/contact"
            className="inline-block bg-accent-500 text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-accent-600 transform hover:scale-105 transition-all duration-300 shadow-xl"
          >
            Go to Contact Page
          </Link>
        </div>
        </section>
    </>
  );
}



