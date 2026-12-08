"use client";

import { useEffect, useState } from "react";
import { ChevronRight, MapPin, Menu, MessageCircle, Navigation, Phone, X } from "lucide-react";
import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChatAssistant } from "./ChatAssistant";
import { LayoutContext } from "./LayoutContext";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Our Services", to: "/services" },
  { label: "Airport", to: "/airport-transportation" },
  { label: "Long-Distance", to: "/long-distance-transportation" },
  { label: "Reviews", to: "/reviews" },
  { label: "Contact", to: "/contact" },
];

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="logo" aria-label="Dickinson Transportation Services home">
      <span className="logo-mark">
        <Navigation size={20} strokeWidth={2.2} />
      </span>
      <span className={light ? "text-white" : "text-navy"}>
        <strong>Dickinson</strong>
        <small>Transportation Services</small>
      </span>
    </Link>
  );
}

function NavItem({ to, className, children }: { to: string; className?: string; children: ReactNode }) {
  const pathname = usePathname();
  const active = to === "/" ? pathname === "/" : pathname === to;
  return (
    <Link href={to} className={[className, active ? "active" : ""].filter(Boolean).join(" ")}>
      {children}
    </Link>
  );
}

function ScrollManager() {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    const title =
      navItems.find((item) => item.to === pathname)?.label ?? "Dickinson Transportation Services";
    document.title =
      pathname === "/"
        ? "Dickinson Transportation Services | Reliable Local Transportation"
        : `${title} | Dickinson Transportation Services`;
  }, [pathname]);

  return null;
}

export function SiteShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <div className="site-shell">
      <ScrollManager />
      <header className="site-header">
        <div className="header-inner multipage-header">
          <Logo />
          <nav className="desktop-nav multipage-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <NavItem key={item.to} to={item.to}>
                {item.label}
              </NavItem>
            ))}
          </nav>
          <div className="header-actions">
            <a className="header-phone" href="tel:+17016902167">
              <Phone size={15} />
              <span>(701) 690-2167</span>
            </a>
            <Link className="btn btn-gold btn-small" href="/contact">
              Request a Ride
            </Link>
          </div>
          <button
            className="menu-button"
            onClick={() => setMenuOpen((current) => !current)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <NavItem key={item.to} to={item.to}>
                {item.label}
                <ChevronRight size={17} />
              </NavItem>
            ))}
            <a className="mobile-phone" href="tel:+17016902167">
              <Phone size={17} /> (701) 690-2167
            </a>
            <Link className="btn btn-gold" href="/contact">
              Request a Ride
            </Link>
          </nav>
        )}
      </header>

      <main>
        <LayoutContext.Provider value={{ openChat: () => setChatOpen(true) }}>{children}</LayoutContext.Provider>
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <Logo light />
            <p>Comfortable, convenient transportation in Dickinson and beyond.</p>
            <div className="social-placeholders" aria-label="Social media links coming soon">
              <span>f</span>
              <span>in</span>
              <span>◎</span>
            </div>
          </div>
          <div className="footer-links">
            <h3>Company</h3>
            <Link href="/">Home</Link>
            <Link href="/about">About Us</Link>
            <Link href="/services">Our Services</Link>
            <Link href="/reviews">Reviews</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div className="footer-links">
            <h3>Transportation</h3>
            <Link href="/services">Local Transportation</Link>
            <Link href="/airport-transportation">Airport Transportation</Link>
            <Link href="/long-distance-transportation">Long-Distance</Link>
            <Link href="/services">Private Transportation</Link>
          </div>
          <div className="footer-contact">
            <h3>Get in Touch</h3>
            <a href="tel:+17016902167">
              <Phone size={16} /> +1 (701) 690-2167
            </a>
            <p>
              <MapPin size={16} /> 30 7th St W
              <br />
              <span>Dickinson, ND 58601</span>
            </p>
            <button onClick={() => setChatOpen(true)}>
              <MessageCircle size={16} /> Chat with Ride Assistant
            </button>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>© 2026 Dickinson Transportation Services LLC. All rights reserved.</p>
          <p>Transportation enquiries are subject to company confirmation.</p>
        </div>
      </footer>

      <ChatAssistant open={chatOpen} setOpen={setChatOpen} />
    </div>
  );
}
