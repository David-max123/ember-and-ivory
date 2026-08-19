function Footer() {
  return (
    <footer className="bg-ember text-ivory px-6 pt-16 pb-8">
      <div className="max-w-6xl mx-auto">
        {/* Main footer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12">
          {/* Brand */}
          <div>
            <a href="#top" className="font-heading text-2xl tracking-wide">
              Ember & Ivory
            </a>

            <p className="font-body text-sm text-ivory/60 leading-relaxed mt-5 max-w-xs">
              Thoughtful food, warm hospitality, and slow moments worth
              remembering.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-body text-xs tracking-[0.2em] text-copper uppercase mb-5">
              Explore
            </h3>

            <nav className="flex flex-col gap-3 font-body text-sm">
              <a
                href="#top"
                className="text-ivory/70 hover:text-copper transition-colors"
              >
                Home
              </a>

              <a
                href="#story"
                className="text-ivory/70 hover:text-copper transition-colors"
              >
                Our Story
              </a>

              <a
                href="#menu"
                className="text-ivory/70 hover:text-copper transition-colors"
              >
                Menu
              </a>

              <a
                href="#experience"
                className="text-ivory/70 hover:text-copper transition-colors"
              >
                Experience
              </a>

              <a
                href="#contact"
                className="text-ivory/70 hover:text-copper transition-colors"
              >
                Contact
              </a>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-body text-xs tracking-[0.2em] text-copper uppercase mb-5">
              Find Us
            </h3>

            <div className="font-body text-sm text-ivory/70 leading-relaxed">
              <p>
                18 Ember Lane
                <br />
                The City Centre
              </p>

              <p className="mt-4">
                hello@emberandivory.com
                <br />
                +1 (555) 014-2026
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-ivory/20 pt-6 flex flex-col sm:flex-row justify-between gap-4 font-body text-xs text-ivory/50">
          <p>
            © {new Date().getFullYear()} Ember & Ivory. All rights reserved.
          </p>

          <p>Crafted with intention.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
