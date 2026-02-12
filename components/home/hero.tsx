import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-secondary pt-32 pb-20 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <div className="mb-6 inline-block">
          <div className="px-4 py-2 bg-accent/10 border border-accent/30 rounded-full">
            <p className="text-accent text-sm font-medium">
              Welcome to the future of digital
            </p>
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 text-balance leading-tight">
          Transform Your Vision Into Digital Reality
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance leading-relaxed">
          We craft exceptional digital experiences for startups and innovative brands. From concept to launch, we deliver solutions that matter.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link
            href="/contact"
            className="inline-block bg-accent text-accent-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            Start Your Project
          </Link>
          <Link
            href="/work"
            className="inline-block border border-border bg-transparent text-foreground px-8 py-3 rounded-lg font-semibold hover:bg-secondary transition-colors"
          >
            View Our Work
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-8 pt-12 border-t border-border/50">
          <div>
            <p className="text-3xl font-bold text-accent mb-2">50+</p>
            <p className="text-muted-foreground text-sm">Projects Delivered</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-accent mb-2">30+</p>
            <p className="text-muted-foreground text-sm">Happy Clients</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-accent mb-2">8+</p>
            <p className="text-muted-foreground text-sm">Years Experience</p>
          </div>
        </div>
      </div>
    </section>
  )
}
