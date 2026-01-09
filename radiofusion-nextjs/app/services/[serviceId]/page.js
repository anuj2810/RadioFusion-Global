import Link from 'next/link';
import { notFound } from 'next/navigation';

const serviceData = {
  telecom: {
    name: "Telecom Communication Solutions",
    tagline: "Redefining Connectivity with Advanced Telecom Solutions",
    description: "We provide end-to-end telecom communication solutions including network design, optimization, and deployment for enterprises and operators. Our expertise spans from traditional telecom infrastructure to cutting-edge 5G networks, ensuring seamless connectivity and optimal performance.",
    icon: "📡",
    accentColor: "from-blue-600 to-cyan-600",
    stats: [
      { value: "500+", label: "Networks Deployed" },
      { value: "99.9%", label: "Uptime Guarantee" },
      { value: "24/7", label: "Expert Support" }
    ],
    features: [
      { title: "Reliable & Scalable Networks", description: "Build robust telecom infrastructure that grows with your business needs" },
      { title: "Cutting-edge Technology", description: "Leverage the latest in 5G, IoT, and network optimization technologies" },
      { title: "Cost-Effective Solutions", description: "Maximize ROI with efficient network designs and optimized operations" },
      { title: "24/7 Expert Support", description: "Round-the-clock technical support and network monitoring services" }
    ],
    caseStudy: {
      title: "Enterprise Network Transformation",
      description: "Successfully deployed a comprehensive telecom solution for a multinational corporation, improving network efficiency by 40% and reducing operational costs by 25%."
    }
  },
  automation: {
    name: "Automation Software Solutions",
    tagline: "Streamline Operations with Intelligent Automation",
    description: "Transform your business processes with our comprehensive automation solutions. We specialize in Python-based automation, AI-driven workflows, and custom software development that eliminates manual tasks and boosts productivity across your organization.",
    icon: "⚙️",
    accentColor: "from-purple-600 to-indigo-600",
    stats: [
      { value: "70%", label: "Time Saved" },
      { value: "95%", label: "Error Reduction" },
      { value: "300+", label: "Projects Completed" }
    ],
    features: [
      { title: "Tailored Workflow Automation", description: "Custom automation solutions designed specifically for your business processes" },
      { title: "Python/AI-based Solutions", description: "Leverage cutting-edge AI and machine learning for intelligent automation" },
      { title: "Seamless Integration", description: "Connect with your existing tools and systems for streamlined operations" },
      { title: "Scalable Architecture", description: "Solutions that grow with your business and adapt to changing needs" }
    ],
    caseStudy: {
      title: "Enterprise Process Automation",
      description: "Implemented automated workflows that reduced processing time by 70% and eliminated 95% of manual data entry errors."
    }
  },
  education: {
    name: "Educational Empowerment & Training",
    tagline: "Empowering Growth Through Knowledge",
    description: "Our comprehensive training programs are designed to empower individuals and teams with industry-relevant skills and cutting-edge knowledge. We offer hands-on, practical training that prepares participants for real-world challenges.",
    icon: "🎓",
    accentColor: "from-green-600 to-teal-600",
    stats: [
      { value: "500+", label: "Students Trained" },
      { value: "95%", label: "Satisfaction Rate" },
      { value: "80%", label: "Career Growth" }
    ],
    features: [
      { title: "Expert-Led Training", description: "Learn from industry professionals with years of practical experience" },
      { title: "Hands-On Learning", description: "Practical, project-based approach to ensure skill mastery" },
      { title: "Industry Certifications", description: "Earn recognized certifications that boost your career prospects" },
      { title: "Career Support", description: "Ongoing mentorship and job placement assistance" }
    ],
    caseStudy: {
      title: "Corporate Training Success",
      description: "Delivered training programs to 500+ professionals with 95% satisfaction rate and 80% career advancement within one year."
    }
  }
};

export async function generateStaticParams() {
  return [
    { serviceId: 'telecom' },
    { serviceId: 'automation' },
    { serviceId: 'education' },
  ];
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const service = serviceData[resolvedParams.serviceId];
  
  if (!service) {
    return {
      title: 'Service Not Found',
    };
  }

  return {
    title: `${service.name} - RadioFusion Global`,
    description: service.description,
  };
}

export default async function ServiceDetail({ params }) {
  const resolvedParams = await params;
  const service = serviceData[resolvedParams.serviceId];

  if (!service) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-900 overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-600/20 via-transparent to-transparent"></div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-secondary-800/30 to-transparent"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="mb-8">
            <div className="flex items-center gap-2 text-sm text-white/70">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <Link href="/services" className="hover:text-white transition-colors">Services</Link>
              <span>/</span>
              <span className="text-white font-medium">{service.name}</span>
            </div>
          </div>

          <div className="max-w-4xl">
            {/* Icon Badge */}
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 mb-8">
              <span className="text-5xl">{service.icon}</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              {service.name}
            </h1>
            <p className="text-2xl md:text-3xl text-white/95 mb-8 font-medium leading-snug">
              {service.tagline}
            </p>
            <p className="text-lg md:text-xl text-white/85 leading-relaxed max-w-3xl">
              {service.description}
            </p>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-12 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {service.stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${service.accentColor} mb-4`}>
                  <span className="text-2xl font-bold text-white">{stat.value}</span>
                </div>
                <p className="text-4xl font-bold text-secondary-900 mb-2">{stat.value}</p>
                <p className="text-base text-secondary-600 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-neutral-50 via-white to-primary-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center px-4 py-2 bg-primary-100 rounded-full mb-4">
              <span className="text-sm font-semibold text-primary-700">WHAT WE OFFER</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-secondary-900 mb-4">
              Key Features & Benefits
            </h2>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              Comprehensive solutions designed to drive your success
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {service.features.map((feature, index) => (
              <div 
                key={index} 
                className="group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl border-2 border-transparent hover:border-primary-300 transition-all duration-300"
              >
                {/* Number Badge */}
                <div className={`absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br ${service.accentColor} rounded-xl flex items-center justify-center shadow-lg`}>
                  <span className="text-xl font-bold text-white">{index + 1}</span>
                </div>
                
                <div className="pt-4">
                  <h3 className="text-xl md:text-2xl font-bold text-secondary-900 mb-3 group-hover:text-primary-700 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-base text-secondary-700 leading-relaxed">{feature.description}</p>
                </div>
                
                {/* Decorative corner */}
                <div className={`absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl ${service.accentColor} opacity-5 rounded-tl-[100px] transition-opacity group-hover:opacity-10`}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center px-4 py-2 bg-green-100 rounded-full mb-4">
              <span className="text-sm font-semibold text-green-700">✓ PROVEN RESULTS</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-secondary-900 mb-4">
              Success Story
            </h2>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              Real-world impact delivered for our clients
            </p>
          </div>
          
          <div className={`relative bg-gradient-to-br ${service.accentColor} rounded-3xl p-1`}>
            <div className="bg-white rounded-3xl p-8 md:p-12">
              {/* Quote Icon */}
              <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${service.accentColor} rounded-2xl mb-6`}>
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/>
                </svg>
              </div>
              
              <h3 className="text-2xl md:text-3xl font-bold text-secondary-900 mb-6">{service.caseStudy.title}</h3>
              <p className="text-lg md:text-xl text-secondary-700 leading-relaxed">{service.caseStudy.description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 md:py-28 bg-gradient-to-br from-secondary-900 via-primary-900 to-primary-800 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px'}}></div>
        </div>
        
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl border-2 border-white/20 mb-8">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
            Let's discuss how {service.name.toLowerCase()} can transform your business and drive measurable results
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center bg-white text-primary-900 px-10 py-5 rounded-xl text-lg font-bold hover:bg-primary-50 hover:shadow-2xl transition-all duration-300"
            >
              <span>Schedule a Consultation</span>
              <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center border-2 border-white text-white px-10 py-5 rounded-xl text-lg font-bold hover:bg-white hover:text-primary-900 transition-all duration-300 hover:shadow-2xl"
            >
              Explore Other Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
