import Link from 'next/link'

export default function WorkPage() {
  const projects = [
    {
      title: 'TechStart Platform',
      category: 'Web Development',
      description: 'A comprehensive SaaS platform for startups to manage their operations. Built with React, Node.js, and PostgreSQL.',
      tags: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
      impact: '45% increase in user engagement',
    },
    {
      title: 'EcoShop Mobile',
      category: 'Mobile App',
      description: 'Sustainable e-commerce mobile app connecting eco-conscious consumers with sustainable brands.',
      tags: ['React Native', 'Firebase', 'Stripe'],
      impact: '10,000+ active users',
    },
    {
      title: 'DesignHub Studio',
      category: 'Web Design',
      description: 'Creative portfolio website for a design studio showcasing their best work with interactive case studies.',
      tags: ['Next.js', 'Framer Motion', 'Tailwind'],
      impact: '3x increase in inquiries',
    },
    {
      title: 'HealthFlow App',
      category: 'Mobile App',
      description: 'Healthcare application connecting patients with doctors. Includes appointment booking and telemedicine features.',
      tags: ['Flutter', 'Firebase', 'Node.js'],
      impact: '25,000+ downloads',
    },
    {
      title: 'CreativeAgency Website',
      category: 'Web Development',
      description: 'Modern agency website with dynamic animations and optimized performance scoring 98/100 on Lighthouse.',
      tags: ['Next.js', 'TypeScript', 'Tailwind'],
      impact: '98 Lighthouse score',
    },
    {
      title: 'FashionHub E-Commerce',
      category: 'E-Commerce',
      description: 'Full-featured e-commerce platform for fashion brand with inventory management and advanced analytics.',
      tags: ['Shopify', 'React', 'Node.js'],
      impact: '$2M+ in sales',
    },
  ]

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Our Work
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
            Explore some of our favorite projects and the impact we've made for our clients.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {projects.map((project, index) => (
            <div key={index} className="bg-card border border-border rounded-lg overflow-hidden hover:border-accent/50 transition-all hover:shadow-lg">
              {/* Placeholder for project image */}
              <div className="w-full h-48 bg-gradient-to-br from-secondary to-background flex items-center justify-center border-b border-border">
                <div className="text-center">
                  <div className="text-4xl font-bold text-accent/30 mb-2">
                    {index + 1}
                  </div>
                  <p className="text-muted-foreground">{project.category}</p>
                </div>
              </div>

              <div className="p-8">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="text-2xl font-bold text-foreground">
                    {project.title}
                  </h3>
                  <span className="text-xs font-semibold bg-accent/10 text-accent px-3 py-1 rounded-full flex-shrink-0">
                    {project.category}
                  </span>
                </div>

                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="text-xs bg-secondary text-foreground px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-accent font-semibold">
                    Impact: {project.impact}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-secondary border border-border rounded-lg p-12 mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="text-4xl font-bold text-accent mb-2">50+</p>
              <p className="text-muted-foreground">Projects Completed</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-accent mb-2">30+</p>
              <p className="text-muted-foreground">Happy Clients</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-accent mb-2">8+</p>
              <p className="text-muted-foreground">Years in Business</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-accent mb-2">500K+</p>
              <p className="text-muted-foreground">End Users Served</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Like What You See?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Let's create something amazing together
          </p>
          <Link
            href="/contact"
            className="inline-block bg-accent text-accent-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            Start Your Project
          </Link>
        </div>
      </div>
    </div>
  )
}
