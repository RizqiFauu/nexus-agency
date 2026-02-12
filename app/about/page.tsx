import Link from 'next/link'

export default function AboutPage() {
  const team = [
    {
      name: 'Sarah Johnson',
      role: 'Founder & Creative Director',
      bio: 'Passionate about creating beautiful digital experiences with 10+ years in design.',
    },
    {
      name: 'Michael Chen',
      role: 'Technical Lead & Full Stack Developer',
      bio: 'Expert in building scalable applications with modern technologies and best practices.',
    },
    {
      name: 'Emma Davis',
      role: 'UX/UI Designer',
      bio: 'Focused on creating intuitive interfaces that users love and engage with daily.',
    },
    {
      name: 'James Wilson',
      role: 'Strategy & Business Development',
      bio: 'Helps clients align digital strategy with business goals for maximum impact.',
    },
  ]

  const values = [
    {
      title: 'Excellence',
      description: 'We never settle for mediocrity. Every project gets our best effort and attention to detail.',
    },
    {
      title: 'Innovation',
      description: 'We stay ahead of the curve, adopting new technologies and methodologies to serve our clients better.',
    },
    {
      title: 'Collaboration',
      description: 'We believe in close partnerships with our clients, ensuring alignment at every step.',
    },
    {
      title: 'Integrity',
      description: 'Honesty and transparency guide all our interactions and business practices.',
    },
  ]

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            About Nexus
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
            We're a team of designers, developers, and strategists passionate about creating digital experiences that transform businesses.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20 items-center">
          <div>
            <h2 className="text-4xl font-bold text-foreground mb-6">Our Story</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Nexus Digital was founded in 2016 with a simple mission: to create digital experiences that matter. What started as a small team of passionate designers and developers has grown into a full-service digital agency serving clients across the globe.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We've worked with startups, scale-ups, and established brands, helping them navigate the digital landscape and achieve their goals. From concept to execution, we're committed to delivering excellence in every project.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Today, we're proud to be a trusted partner for businesses looking to make an impact in the digital world. But we're just getting started.
            </p>
          </div>

          <div className="bg-secondary border border-border rounded-lg p-8">
            <div className="space-y-6">
              <div>
                <p className="text-4xl font-bold text-accent mb-2">8+</p>
                <p className="text-muted-foreground">Years in Business</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-accent mb-2">50+</p>
                <p className="text-muted-foreground">Projects Delivered</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-accent mb-2">30+</p>
                <p className="text-muted-foreground">Happy Clients</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-accent mb-2">500K+</p>
                <p className="text-muted-foreground">End Users Served</p>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-card border border-border rounded-lg p-8">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <div className="w-6 h-6 bg-accent rounded" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-card border border-border rounded-lg overflow-hidden hover:border-accent/50 transition-colors">
                <div className="w-full h-48 bg-gradient-to-br from-secondary to-background flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-accent/20 rounded-full mx-auto flex items-center justify-center">
                      <span className="text-2xl font-bold text-accent">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-1">
                    {member.name}
                  </h3>
                  <p className="text-accent text-sm font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
