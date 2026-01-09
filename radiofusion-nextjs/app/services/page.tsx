import Link from 'next/link';
import Image from 'next/image';

export const metadata = {
  title: "Services - RadioFusion Global India Pvt Ltd",
  description: "Explore RadioFusion Global's comprehensive technology services: Telecom Solutions, Custom Automation, and Education & Internship Programs.",
  openGraph: {
    title: "Our Services - RadioFusion Global",
    description: "Telecom Solutions, Automation Software, and Education & Internship Programs tailored for your success.",
    images: ["/assets/images/services/banner.webp"],
  },
};

const services = [
  {
    id: "telecom",
    title: "Telecom Communication Solutions",
    description: "End-to-end telecom solutions including network design, optimization, and deployment for enterprises and operators.",
    image: "/assets/images/services/telecom.webp",
    features: ["Network Optimization", "5G Deployment", "Testing & Validation", "24/7 Support"]
  },
  {
    id: "automation",
    title: "Automation Software Solutions",
    description: "Transform your business processes with Python-based automation, AI-driven workflows, and custom software development.",
    image: "/assets/images/services/automation.webp",
    features: ["Custom Workflows", "AI Integration", "Process Automation", "Productivity Tools"]
  },
  {
    id: "education",
    title: "Education & Internship Programs",
    description: "Comprehensive training programs with internships designed to empower individuals with industry-relevant skills and real-world experience.",
    image: "/assets/images/services/course.webp",
    features: ["Expert-Led Training", "Hands-On Internships", "Industry Certifications", "Real-World Projects"]
  }
];

export default function Services() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <Image
          src="/assets/images/services/banner.webp"
          alt="Our Services"
          fill
          className="object-cover object-center"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-950/95 via-primary-800/90 to-secondary-900/95">
          {/* Animated Background Elements */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-20 w-32 h-32 border-2 border-white rounded-full animate-pulse"></div>
            <div className="absolute top-40 right-32 w-48 h-48 border-2 border-white rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
            <div className="absolute bottom-32 left-40 w-40 h-40 border-2 border-white rounded-full animate-pulse" style={{animationDelay: '2s'}}></div>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
            <div className="max-w-3xl">
              <div className="inline-block bg-gradient-to-r from-accent-400 to-accent-600 text-white px-6 py-2 rounded-full text-sm font-semibold mb-6 animate-pulse">
                ✨ Innovative Solutions for Modern Business
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-8xl font-bold text-white mb-8 leading-tight">
                Transform Your Business
              </h1>
              <p className="text-xl md:text-2xl text-neutral-200 mb-10 leading-relaxed">
                Comprehensive technology solutions tailored to drive your success in the digital age
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="#services" className="inline-flex items-center bg-gradient-to-r from-accent-400 to-accent-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:shadow-2xl transition-all duration-300 hover:scale-105">
                  Explore Services ↓
                </Link>
                <Link href="/contact" className="inline-flex items-center bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white/20 transition-all duration-300">
                  Get Started →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-20 md:py-32 bg-gradient-to-b from-white via-primary-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-block bg-gradient-to-r from-accent-400 to-accent-600 text-white px-6 py-2 rounded-full text-sm font-semibold mb-6">
              Our Expertise
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-950 mb-6">
              What We Offer
            </h2>
            <p className="text-xl text-primary-700 max-w-3xl mx-auto">
              Discover our range of professional services designed to help your business thrive in the digital age
            </p>
          </div>

          <div className="grid gap-16">
            {services.map((service, index) => (
              <div
                key={service.id}
                className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden"
              >
                {/* Gradient Border Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent-400 via-primary-600 to-secondary-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute inset-[2px] bg-white rounded-3xl"></div>
                
                <div className={`relative grid md:grid-cols-2 gap-8 items-center p-8 md:p-12 ${
                  index % 2 === 1 ? 'md:grid-flow-col-dense' : ''
                }`}>
                  <div className={index % 2 === 1 ? 'md:col-start-2' : ''}>
                    <div className="inline-block bg-gradient-to-r from-accent-400 to-accent-600 text-white px-4 py-1 rounded-full text-xs font-semibold mb-4">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold text-primary-950 mb-6 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-accent-500 group-hover:to-primary-700 group-hover:bg-clip-text transition-all duration-300">
                      {service.title}
                    </h3>
                    <p className="text-lg text-primary-700 mb-8 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="grid grid-cols-2 gap-4 mb-10">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-primary-600 font-medium">
                          <div className="w-8 h-8 mr-3 bg-gradient-to-br from-accent-400 to-accent-600 rounded-lg flex items-center justify-center flex-shrink-0">
                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/services/${service.id}`}
                      className="inline-flex items-center bg-gradient-to-r from-accent-400 to-accent-600 text-white px-10 py-5 rounded-xl text-lg font-semibold hover:shadow-2xl transition-all duration-300 hover:scale-105 group/btn"
                    >
                      Learn More
                      <svg className="w-5 h-5 ml-2 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                  <div className={`relative h-96 rounded-2xl overflow-hidden group-hover:scale-105 transition-transform duration-500 ${index % 2 === 1 ? 'md:col-start-1' : ''}`}>
                    <div className="absolute inset-0 bg-gradient-to-br from-accent-400/20 to-primary-600/20 z-10 group-hover:opacity-0 transition-opacity duration-500"></div>
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-900 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent-400 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Trusted by Industry Leaders
            </h2>
            <p className="text-xl text-neutral-200 max-w-2xl mx-auto">
              Our track record speaks for itself
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8 mb-20">
            {[
              { number: '100+', label: 'Projects Delivered' },
              { number: '50+', label: 'Happy Clients' },
              { number: '15+', label: 'Years Experience' },
              { number: '24/7', label: 'Support Available' }
            ].map((stat, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center hover:bg-white/20 transition-all duration-300 hover:scale-105">
                <div className="text-5xl md:text-6xl font-bold text-white mb-3">{stat.number}</div>
                <div className="text-neutral-200 text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-white via-primary-50 to-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block bg-gradient-to-r from-accent-400 to-accent-600 text-white px-6 py-2 rounded-full text-sm font-semibold mb-6">
            Let's Work Together
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-950 mb-8">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-primary-700 mb-12 max-w-3xl mx-auto">
            Contact us today to discuss your project and discover how our innovative solutions can drive your success
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center bg-gradient-to-r from-accent-400 to-accent-600 text-white px-10 py-5 rounded-xl text-lg font-semibold hover:shadow-2xl transition-all duration-300 hover:scale-105 group"
            >
              Get Started Today
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <Link
              href="/courses"
              className="inline-flex items-center bg-white border-2 border-primary-300 text-primary-900 px-10 py-5 rounded-xl text-lg font-semibold hover:border-accent-500 hover:shadow-xl transition-all duration-300"
            >
              Explore Training Programs
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
