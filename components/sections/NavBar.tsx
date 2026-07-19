"use client";

import { useState, useEffect } from "react";
import { Menu, X, Shield } from "lucide-react";

const navLinks = [
  { label: "Funcionalidades", href: "/funcionalidades" },
  { label: "Segurança", href: "/seguranca" },
  { label: "Preços", href: "/precos" },
  { label: "Blog", href: "/blog" },
  { label: "Contato", href: "/contato" },
];

export function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/90 backdrop-blur-md border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 bg-[#FFC000] flex items-center justify-center">
            <Shield className="w-4.5 h-4.5 text-black" size={18} />
          </div>
          <span className="text-white font-semibold text-base tracking-tight">
            Gov<span className="text-[#FFC000]">TI</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[#7D7D7D] hover:text-white text-sm transition-colors duration-200 tracking-wide"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#cta"
            className="text-sm text-[#7D7D7D] hover:text-white transition-colors duration-200 px-4 py-2"
          >
            Entrar
          </a>
          <a href="#cta" className="btn-gold text-xs py-2.5 px-5">
            Começar Grátis
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white p-2"
          aria-label="Menu"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-black border-t border-white/5 px-6 py-6 flex flex-col gap-5">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-[#7D7D7D] hover:text-white text-sm tracking-wide transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 border-t border-white/5 flex flex-col gap-3">
            <a href="/login" className="btn-ghost text-xs justify-center">
              Entrar
            </a>
            <a href="/cadastro" className="btn-gold text-xs justify-center">
              Começar Grátis
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
