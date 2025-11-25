export default function Featured() {
  const featured = [
    {
      title: "The Founder's Paradox",
      description: "Why the skills that got you here won't get you there",
      category: "BUSINESS",
      date: "2025-01-15",
    },
    {
      title: "Money Isn't Evil (You Are)",
      description: "Reframing your relationship with wealth and success",
      category: "FINANCE",
      date: "2025-01-08",
    },
    {
      title: "Building in Public: The Weird Way",
      description: "How transparency became my competitive advantage",
      category: "BUILDING",
      date: "2024-12-28",
    },
  ]

  return (
    <section id="featured" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold font-mono text-primary mb-12">FEATURED WRITING</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {featured.map((post, i) => (
            <div
              key={i}
              className="group p-6 bg-card border-2 border-primary/30 hover:border-primary transition-all hover:translate-y-[-4px] cursor-pointer"
            >
              <div className="text-xs font-mono text-accent mb-2">{post.category}</div>

              <h3 className="text-xl font-bold font-mono text-primary mb-3 group-hover:underline">{post.title}</h3>

              <p className="text-foreground/70 text-sm mb-4 leading-relaxed">{post.description}</p>

              <div className="flex justify-between items-center text-xs font-mono text-foreground/60">
                <span>{new Date(post.date).toLocaleDateString()}</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-3 bg-primary text-primary-foreground font-mono font-bold hover:scale-105 transition-transform border-2 border-primary">
            VIEW ALL POSTS
          </button>
        </div>
      </div>
    </section>
  )
}
