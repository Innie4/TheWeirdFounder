export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 bg-accent/5 border-y border-accent/20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold font-mono text-primary mb-12 text-center">
          START A CONVERSATION
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h3 className="text-xl font-bold font-mono text-primary">DIRECT</h3>

            <div>
              <p className="text-sm font-mono text-foreground/60 mb-2">EMAIL</p>
              <a href="mailto:contact@theweirdfounder.com" className="text-primary font-mono hover:underline">
                contact@theweirdfounder.com
              </a>
            </div>

            <div>
              <p className="text-sm font-mono text-foreground/60 mb-2">TWITTER / X</p>
              <a
                href="https://twitter.com"
                target="_blank"
                className="text-primary font-mono hover:underline"
                rel="noreferrer"
              >
                @theweirdfounder
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-bold font-mono text-primary">COLLABORATE</h3>

            <p className="text-foreground/80">
              Speaking engagements, podcast appearances, partnerships, and collaborations welcome.
            </p>

            <button className="w-full px-6 py-3 bg-primary text-primary-foreground font-mono font-bold hover:scale-105 transition-transform border-2 border-primary">
              BOOK A CALL
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
