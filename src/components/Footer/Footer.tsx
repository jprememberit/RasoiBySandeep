export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-black/80 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          <div>
            <div
              className="text-2xl font-semibold text-white"
              style={{ fontFamily: "Orbitron" }}
            >
              Rasoi <span className="text-white/70">by Sandeep</span>
            </div>

            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/60">
              Homemade Punjabi food — cooked in small batches and served with
              heart.
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold tracking-wide text-white/80">
              Quick links
            </h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>
                <a className="hover:text-white transition" href="#home">
                  Home
                </a>
              </li>
              <li>
                <a className="hover:text-white transition" href="#menu">
                  Menu
                </a>
              </li>
              <li>
                <a className="hover:text-white transition" href="#about">
                  About
                </a>
              </li>
              <li>
                <a className="hover:text-white transition" href="#order">
                  Order
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold tracking-wide text-white/80">
              Contact
            </h4>

            <div className="space-y-2 text-sm text-white/60">
              <p>
                Phone:{" "}
                <a className="hover:text-white transition" href="tel:+4700000000">
                  +47 00 00 00 00
                </a>
              </p>

              <p>
                Email:{" "}
                <a
                  className="hover:text-white transition"
                  href="mailto:hello@rasoi.example"
                >
                  hello@rasoi.example
                </a>
              </p>

              <p className="text-white/50">
                Oslo, Norway (pickup & delivery)
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© {year} Rasoi by Sandeep. All rights reserved.</p>

          <div className="flex gap-4">
            <a href="#order" className="hover:text-white transition">
              Place an order
            </a>
            <a href="#menu" className="hover:text-white transition">
              View menu
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
