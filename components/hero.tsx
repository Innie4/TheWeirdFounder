export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <h1 className="text-5xl md:text-7xl font-bold font-mono text-primary [text-shadow:_4px_4px_0px_rgba(139,111,71,0.3)]">
          THE WEIRD FOUNDER
        </h1>

        <p className="text-lg md:text-2xl text-foreground/80 font-mono max-w-2xl mx-auto leading-relaxed">
          Building unorthodox businesses. Writing unconventional wisdom. Living a weird but wonderful journey.
        </p>

        <div className="flex gap-4 justify-center pt-8 flex-wrap">
          <button className="px-8 py-3 bg-primary text-primary-foreground font-mono font-bold hover:scale-105 transition-transform border-2 border-primary">
            READ STORIES
          </button>
          <button className="px-8 py-3 bg-transparent text-primary font-mono font-bold border-2 border-primary hover:bg-primary/10 transition-colors">
            GET IN TOUCH
          </button>
        </div>

        <div className="pt-12 text-accent/60 font-mono text-sm animate-bounce">↓ SCROLL DOWN ↓</div>
      </div>
    </section>
  )
}
