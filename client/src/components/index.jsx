
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Menu,
  X,
  MessageCircle
} from 'lucide-react';

const WHATSAPP_NUMBER = '918260760349';
const BUSINESS_EMAIL = 'weblance101@gmail.com';
const BUSINESS_PHONE = '+918260760349';

const message = encodeURIComponent(
  "Hello Weblance, I'd like to discuss a project."
);

export const whatsappUrl =
  `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

export function Button({
  to = '/contact',
  children = 'Start a project',
  secondary = false
}) {
  return (
    <Link
      className={`button ${secondary ? 'button-secondary' : ''}`}
      to={to}
    >
      {children}
      <ArrowUpRight size={17} />
    </Link>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    ['Home', '/'],
    ['About', '/about'],
    ['Services', '/services'],
    ['Portfolio', '/portfolio'],
    ['Contact', '/contact']
  ];

  return (
    <header className="nav-wrap">
      <nav className="nav container">
        <Link
          to="/"
          className="logo"
          onClick={() => setOpen(false)}
        >
          web<span>lance</span><b>.</b>
        </Link>

        <button
          className="menu-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${open ? 'nav-open' : ''}`}>
          {links.map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              onClick={() => setOpen(false)}
            >
              {label}
            </NavLink>
          ))}

          <Button>Let's talk</Button>
        </div>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Link to="/" className="logo">
              web<span>lance</span><b>.</b>
            </Link>

            <p>
              Digital experiences built with clarity,
              creativity and purpose.
            </p>

            <strong className="footer-tag">
              Think Digital. Build Smart. Grow Beyond.
            </strong>
          </div>

          <div className="footer-links">
            <div>
              <b>Explore</b>
              <Link to="/about">About</Link>
              <Link to="/services">Services</Link>
              <Link to="/portfolio">Portfolio</Link>
              <Link to="/contact">Contact</Link>
            </div>

            <div>
              <b>Connect</b>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>

              <a href={`mailto:${BUSINESS_EMAIL}`}>
                Email us
              </a>

              <a href={`tel:${BUSINESS_PHONE}`}>
                Call us
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Weblance. All rights reserved.
          </span>
          <span>Independent digital agency · India</span>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      className="whatsapp-float"
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Weblance on WhatsApp"
    >
      <MessageCircle size={23} />
    </a>
  );
}

export function SectionHeading({ eyebrow, title, copy }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

export function Reveal({ children, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1]
      }}
    >
      {children}
    </motion.div>
  );
}

// Static decorative star field
export function SparkleBackground() {
  return (
    <div className="sparkle-background" aria-hidden="true">
      <span className="sparkle sparkle-a" />
      <span className="sparkle sparkle-b" />
      <span className="sparkle sparkle-c" />
      <span className="sparkle sparkle-d" />
      <span className="sparkle sparkle-e" />
    </div>
  );
}
