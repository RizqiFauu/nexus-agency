import Link from 'next/link'

export default function ServicesPage() {
  const services = [
    {
      title: 'Web Design',
      description: 'Beautiful, user-centric design that brings your brand to life. We create interfaces that are both stunning and functional.',
      features: ['UI/UX Design', 'Wireframing', 'Prototyping', 'Design Systems'],
    },
    {
      title: 'Web Development',
      description: 'Modern, scalable web applications built with the latest technologies. Performance and security are at the core of everything we build.',
      features: ['Frontend Development', 'Backend Development', 'Full Stack', 'API Development'],
    },
    {
      title: 'Mobile Apps',
      description: 'Native and cross-platform mobile applications that deliver exceptional user experiences on iOS and Android.',
      features: ['iOS Development', 'Android Development', 'Cross-platform', 'App Store Optimization'],
    },
    {
      title: 'E-Commerce',
      description: 'Complete e-commerce solutions that drive sales and conversions. From design to payment integration, we handle it all.',
      features: ['Store Setup', 'Product Management', 'Payment Integration', 'Analytics & Optimization'],
    },
    {
      title: 'Digital Strategy',
      description: 'Comprehensive digital strategy that aligns with your business goals. We help you navigate the digital landscape.',
      features: ['Market Analysis', 'Competitor Research', 'Strategy Development', 'Implementation Planning'],
    },
    {
      title: 'Maintenance & Support',
      description: 'Ongoing support and maintenance to keep your digital products running smoothly and securely.',
      features: ['Technical Support', 'Security Updates', 'Performance Optimization', 'Feature Enhancement'],
    },
  ]

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Our Services
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
            Comprehensive digital solutions tailored to your business needs. From strategy to execution, we've got you covered.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div key={index} className="bg-card border border-border rounded-lg p-8 hover:border-accent/50 transition-colors">
              <h3 className="text-2xl font-bold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="bg-secondary border border-border rounded-lg p-12 mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
            Our Process
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-accent/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-accent">01</span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">Discovery</h3>
              <p className="text-muted-foreground text-sm">We understand your goals and challenges</p>
            </div>
            <div className="text-center">
              <div className="bg-accent/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-accent">02</span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">Strategy</h3>
              <p className="text-muted-foreground text-sm">We create a tailored plan for success</p>
            </div>
            <div className="text-center">
              <div className="bg-accent/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-accent">03</span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">Execution</h3>
              <p className="text-muted-foreground text-sm">We build with precision and care</p>
            </div>
            <div className="text-center">
              <div className="bg-accent/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-accent">04</span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">Launch</h3>
              <p className="text-muted-foreground text-sm">We deliver and support your success</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Ready to Get Started?
          </h2>
          <Link
            href="/contact"
            className="inline-block bg-accent text-accent-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            Let's Talk
          </Link>
        </div>
      </div>
    </div>
  )
}
