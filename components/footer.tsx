export default function Footer() {
  return (
    <footer className="border-t border-accent/20 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-8">
          <div>
            <p className="font-mono font-bold text-primary mb-2">THE WEIRD FOUNDER</p>
            <p className="text-sm text-foreground/60">Building, writing, and thinking differently.</p>
          </div>

          <div>
            <p className="font-mono font-bold text-primary mb-3">LINKS</p>
            <div className="space-y-2 text-sm">
              <a href="#" className="block text-foreground/60 hover:text-primary transition-colors">
                Blog
              </a>
              <a href="#" className="block text-foreground/60 hover:text-primary transition-colors">
                About
              </a>
              <a href="#" className="block text-foreground/60 hover:text-primary transition-colors">
                Contact
              </a>
            </div>
          </div>

          <div>
            <p className="font-mono font-bold text-primary mb-3">SOCIAL</p>
            <div className="space-y-2 text-sm">
              <a href="#" className="block text-foreground/60 hover:text-primary transition-colors">
                Twitter
              </a>
              <a href="#" className="block text-foreground/60 hover:text-primary transition-colors">
                LinkedIn
              </a>
              <a href="#" className="block text-foreground/60 hover:text-primary transition-colors">
                Newsletter
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-accent/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-foreground/60 font-mono">
          <p>© 2025 The Weird Founder. All rights weird.</p>
          <p>Built with code, coffee, and unconventional thinking.</p>
        </div>
      </div>
    </footer>
  )
}
