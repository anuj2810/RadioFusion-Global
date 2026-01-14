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
    <main className="min-h-screen bg-white">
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
        <div className="absolute inset-0 bg-primary-950/85">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-full flex items-end justify-end pb-16">
            <div className="inline-block bg-white/14 text-white px-4 py-2 rounded-full text-xs font-medium tracking-[0.2em] border border-white/20 backdrop-blur-sm">
              INNOVATIVE SOLUTIONS FOR MODERN BUSINESS
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-20 md:py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-12 md:mb-16">
            <div className="inline-block bg-white text-accent-600 px-4 py-2 rounded-full text-xs font-medium tracking-[0.2em] mb-3 border border-accent-100">
              Our Expertise
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-primary-950 mb-4">
              What We Offer
            </h2>
            <p className="text-base sm:text-lg text-primary-700 max-w-3xl mx-auto">
              Discover our range of professional services designed to help your business thrive in the digital age
            </p>
          </div>

          <div className="grid gap-16">
            {services.map((service, index) => (
              <div
                key={service.id}
                className="group relative bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden border border-neutral-200"
              >
                <div className={`relative grid md:grid-cols-2 gap-8 items-center p-8 md:p-10 ${
                  index % 2 === 1 ? 'md:grid-flow-col-dense' : ''
                }`}>
                  <div className={index % 2 === 1 ? 'md:col-start-2' : ''}>
                    <div className="inline-block bg-neutral-100 text-primary-800 px-3 py-1 rounded-full text-xs font-medium mb-3">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    <h3 className="text-2xl md:text-3xl font-semibold text-primary-950 mb-4 group-hover:text-accent-600 transition-colors duration-200">
                      {service.title}
                    </h3>
                    <p className="text-base md:text-lg text-primary-700 mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="grid grid-cols-2 gap-3 mb-8">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-primary-700 text-sm font-medium">
                          <div className="w-6 h-6 mr-2 bg-accent-500 rounded-full flex items-center justify-center shrink-0">
                            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <span className="leading-snug">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/services/${service.id}`}
                      className="inline-flex items-center bg-accent-500 text-white px-8 py-3 rounded-lg text-base font-medium hover:bg-accent-600 transition-colors duration-200 shadow-md group/btn"
                    >
                      Learn More
                      <svg className="w-5 h-5 ml-2 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                  <div className={`relative h-80 md:h-96 rounded-xl overflow-hidden bg-neutral-100 ${index % 2 === 1 ? 'md:col-start-1' : ''}`}>
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-contain"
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
      <section className="py-20 md:py-24 bg-neutral-50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-40 pointer-events-none">
          <div className="absolute -top-10 left-0 w-40 h-40 bg-accent-100 rounded-full blur-2xl" />
          <div className="absolute bottom-0 right-0 w-56 h-56 bg-primary-100 rounded-full blur-2xl" />
        </div>

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold text-primary-950 mb-3">
              Trusted by Industry Leaders
            </h2>
            <p className="text-base sm:text-lg text-primary-700 max-w-2xl mx-auto">
              Our track record speaks for itself
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 md:gap-8">
            {[
              { number: '100+', label: 'Projects Delivered' },
              { number: '50+', label: 'Happy Clients' },
              { number: '15+', label: 'Years Experience' },
              { number: '24/7', label: 'Support Available' }
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 text-center shadow-sm border border-neutral-200 hover:shadow-md transition-shadow duration-200"
              >
                <div className="text-3xl md:text-4xl font-semibold text-primary-950 mb-1">{stat.number}</div>
                <div className="text-primary-700 text-sm md:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-24 bg-neutral-50">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <div className="inline-block bg-white text-accent-600 px-4 py-2 rounded-full text-xs font-medium tracking-[0.2em] mb-3 border border-accent-100">
            Let&apos;s Work Together
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-primary-950 mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-base sm:text-lg text-primary-700 mb-10 max-w-3xl mx-auto">
            Contact us today to discuss your project and discover how our innovative solutions can drive your success
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center bg-accent-500 text-white px-8 py-3 rounded-lg text-base font-medium hover:bg-accent-600 transition-colors duration-200 shadow-md group"
            >
              Get Started Today
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <Link
              href="/courses"
              className="inline-flex items-center bg-white border border-primary-200 text-primary-900 px-8 py-3 rounded-lg text-base font-medium hover:border-accent-500 hover:bg-white transition-colors duration-200"
            >
              Explore Training Programs
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
