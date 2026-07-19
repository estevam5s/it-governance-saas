"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Shield,
  Sun,
  Moon,
  ArrowUp,
  Mail,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Github,
  Heart,
  type LucideIcon,
} from "lucide-react";

const navigation = {
  sections: [
    {
      name: "Produto",
      items: [
        { name: "Funcionalidades", href: "/funcionalidades" },
        { name: "Segurança", href: "/seguranca" },
        { name: "Preços", href: "/precos" },
        { name: "Dashboard", href: "/dashboard" },
      ],
    },
    {
      name: "Empresa",
      items: [
        { name: "Sobre", href: "/sobre" },
        { name: "Blog", href: "/blog" },
        { name: "Carreiras", href: "/carreiras" },
        { name: "Contato", href: "/contato" },
      ],
    },
    {
      name: "Recursos",
      items: [
        { name: "Documentação", href: "/documentacao" },
        { name: "Central de ajuda", href: "/central-de-ajuda" },
        { name: "Status", href: "/status" },
        { name: "Comunidade", href: "/comunidade" },
      ],
    },
    {
      name: "Legal",
      items: [
        { name: "Termos", href: "/termos" },
        { name: "Privacidade", href: "/privacidade" },
        { name: "LGPD", href: "/lgpd" },
        { name: "Cookies", href: "/cookies" },
      ],
    },
    {
      name: "Soluções",
      items: [
        { name: "Gestão de Ativos", href: "/dashboard/ativos" },
        { name: "Compliance", href: "/dashboard/compliance" },
        { name: "Auditorias", href: "/dashboard/auditorias" },
        { name: "Riscos", href: "/dashboard/riscos" },
      ],
    },
    {
      name: "Outros",
      items: [
        { name: "Login", href: "/login" },
        { name: "Cadastro", href: "/cadastro" },
        { name: "Parceiros", href: "/parceiros" },
        { name: "API", href: "/api-docs" },
      ],
    },
  ],
};

const socials: { icon: LucideIcon; label: string; href: string }[] = [
  { icon: Mail, label: "Email", href: "mailto:contato@govti.com.br" },
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
  { icon: Github, label: "GitHub", href: "#" },
];

export function Footer() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  const handleScrollTop = () => {
    window.scroll({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer-dotted bg-black w-full px-2 border-t border-b border-dotted border-white/15">
      {/* Brand + description */}
      <div className="relative mx-auto grid max-w-7xl items-center justify-center gap-6 p-10 pb-0 md:flex">
        <Link href="/" className="flex items-center justify-center">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-[#FFC000] flex items-center justify-center">
              <Shield className="text-black" size={20} />
            </div>
            <span className="text-white font-semibold text-lg tracking-tight">
              Gov<span className="text-[#FFC000]">TI</span>
            </span>
          </div>
        </Link>
        <p className="text-center text-xs leading-relaxed text-[#7D7D7D] md:text-left max-w-2xl">
          Bem-vindo ao GovTI — a plataforma de governança de TI que centraliza
          ativos, políticas, riscos, auditorias e compliance em um único
          ambiente seguro. Missão: dar às equipes de tecnologia as ferramentas
          para governar com confiança, rastreabilidade e excelência.
        </p>
      </div>

      {/* Nav grid */}
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="border-b border-dotted border-white/15" />
        <div className="py-10">
          <div className="grid grid-cols-2 md:flex md:flex-row justify-between gap-6 leading-6">
            {navigation.sections.map((section) => (
              <div key={section.name}>
                <h4 className="text-[10px] uppercase tracking-[0.15em] text-[#FFC000] font-medium mb-3">
                  {section.name}
                </h4>
                <ul className="flex flex-col space-y-2">
                  {section.items.map((item) => (
                    <li key={item.name} className="flow-root">
                      <Link
                        href={item.href}
                        className="text-xs text-[#7D7D7D] hover:text-white hover:-translate-y-0.5 transition-all duration-200 inline-block"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="border-b border-dotted border-white/15" />
      </div>

      {/* Socials + theme toggle (footer.md) */}
      <div className="flex flex-wrap justify-center gap-y-6">
        <div className="flex flex-wrap items-center justify-center gap-3 gap-y-4 px-6">
          {socials.map((s) => (
            <a
              key={s.label}
              aria-label={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="footer-icon-btn"
            >
              <s.icon strokeWidth={1.5} className="h-5 w-5 text-[#7D7D7D]" />
            </a>
          ))}
        </div>

        {/* Theme toggle ring (footer.md) */}
        <div className="flex items-center justify-center px-6">
          <div className="footer-theme-ring">
            <button
              onClick={() => setTheme("light")}
              className={`footer-theme-btn ${theme === "light" ? "bg-white text-black" : "text-white"}`}
              aria-label="Light mode"
            >
              <Sun className="h-5 w-5" strokeWidth={1} />
            </button>
            <button
              onClick={handleScrollTop}
              className="footer-theme-btn text-[#7D7D7D] hover:text-[#FFC000]"
              aria-label="Back to top"
            >
              <ArrowUp className="h-3 w-3" />
            </button>
            <button
              onClick={() => setTheme("dark")}
              className={`footer-theme-btn ${theme === "dark" ? "bg-[#FFC000] text-black" : "text-white"}`}
              aria-label="Dark mode"
            >
              <Moon className="h-5 w-5" strokeWidth={1} />
            </button>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mx-auto mb-10 mt-10 flex flex-col justify-between text-center text-xs md:max-w-7xl px-6">
        <div className="flex flex-row items-center justify-center gap-1 text-[#7D7D7D]">
          <span>©</span>
          <span>{new Date().getFullYear()}</span>
          <span>GovTI — Feito com</span>
          <Heart className="text-[#FFC000] mx-1 h-4 w-4 animate-pulse" />
          <span>para equipes de TI que valorizam governança.</span>
        </div>
        <div className="mt-3 text-[10px] text-[#555]">
          Em conformidade com a LGPD (Lei 13.709/2018). Para exercer seus
          direitos, contate nosso DPO.
        </div>
      </div>
    </footer>
  );
}
