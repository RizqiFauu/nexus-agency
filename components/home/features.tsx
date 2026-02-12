export default function Features() {
  const features = [
    {
      title: 'Strategic Design',
      description: 'We combine beautiful aesthetics with strategic thinking to create digital products that solve real problems.',
    },
    {
      title: 'Modern Development',
      description: 'Built with cutting-edge technologies and best practices, ensuring scalability, performance, and security.',
    },
    {
      title: 'User Experience',
      description: 'Every interaction is carefully crafted. We focus on making your users happy with intuitive interfaces.',
    },
    {
      title: 'Digital Strategy',
      description: 'From discovery to launch, we guide you through every step with data-driven insights and expertise.',
    },
    {
      title: 'Performance First',
      description: 'Lightning-fast load times and optimized experiences that convert visitors into customers.',
    },
    {
      title: '24/7 Support',
      description: 'Our dedicated team is here to support your project with ongoing maintenance and improvements.',
    },
  ]

  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Why Choose Nexus
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
            We're not just a digital agency. We're your strategic partner in building products that matter.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-card border border-border rounded-lg p-8 hover:border-accent/50 transition-colors">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <div className="w-6 h-6 bg-accent rounded-md" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
