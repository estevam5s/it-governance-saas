"use client";

import { MarketingPage, PageHero } from "@/components/sections/MarketingPage";
import type { ReactNode } from "react";

export interface LegalSection {
  heading: string;
  body: ReactNode;
}

export function LegalPage({
  label,
  title,
  highlight,
  updated,
  intro,
  sections,
}: {
  label: string;
  title: string;
  highlight?: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <MarketingPage>
      <PageHero label={label} title={title} highlight={highlight} description={intro} />

      <section className="py-12 px-6 md:px-10">
        <div className="max-w-3xl mx-auto">
          <div className="text-[10px] uppercase tracking-[0.18em] text-[#555] mb-10 border-b border-dotted border-white/15 pb-3" data-page-anim>
            Última atualização: {updated}
          </div>

          <div className="space-y-10">
            {sections.map((s, i) => (
              <div key={s.heading} data-page-anim>
                <h2 className="flex items-center gap-3 text-lg font-light text-white mb-3">
                  <span className="text-[#FFC000] text-xs font-mono">{String(i + 1).padStart(2, "0")}</span>
                  {s.heading}
                </h2>
                <div className="text-sm text-[#7D7D7D] font-light leading-relaxed space-y-3 pl-7">
                  {s.body}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 pt-8 border-t border-dotted border-white/15 text-xs text-[#555]" data-page-anim>
            Em caso de dúvidas sobre este documento, contate nosso DPO em <a href="mailto:dpo@govti.com.br" className="text-[#FFC000] hover:underline">dpo@govti.com.br</a>.
          </div>
        </div>
      </section>
    </MarketingPage>
  );
}

export function P({ children }: { children: ReactNode }) {
  return <p>{children}</p>;
}

export function UL({ children }: { children: ReactNode }) {
  return <ul className="space-y-2 pl-4">{children}</ul>;
}

export function LI({ children }: { children: ReactNode }) {
  return <li className="flex items-start gap-2"><span className="w-1 h-1 bg-[#FFC000]/60 mt-2 flex-shrink-0" /><span>{children}</span></li>;
}
