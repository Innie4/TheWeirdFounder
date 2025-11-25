export default function About() {
  return (
    <section id="about" className="py-20 px-4 bg-accent/5 border-y border-accent/20">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="w-full aspect-square bg-primary/20 border-4 border-primary flex items-center justify-center">
              <div className="text-6xl font-mono text-primary/40">[AVATAR]</div>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold font-mono text-primary">WHO IS THIS WEIRDO?</h2>

            <div className="space-y-4 text-foreground/80 leading-relaxed">
              <p>
                Welcome. I&apos;m that person who doesn&apos;t follow the playbook. I build businesses that
                shouldn&apos;t work but do. I write about personal finance through an unconventional lens. I share what
                most founders won&apos;t.
              </p>

              <p>
                By day, I navigate the chaos of entrepreneurship. By night, I document the journey. No fluff, no hustle
                porn, no BS—just honest takes on building, failing, and growing weird.
              </p>

              <p>
                This is my corner of the internet. Here&apos;s where I share what I&apos;ve learned about business,
                money, mindset, and the occasional existential crisis.
              </p>
            </div>

            <div className="pt-4 border-t border-accent/30">
              <h3 className="font-mono font-bold text-primary mb-3">SPECIALTIES:</h3>
              <div className="flex flex-wrap gap-2">
                {["Personal Finance", "Business Building", "Writing", "Growth Hacking", "Unconventional Thinking"].map(
                  (skill) => (
                    <span key={skill} className="px-4 py-2 bg-primary/10 border border-primary text-sm font-mono">
                      {skill}
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
