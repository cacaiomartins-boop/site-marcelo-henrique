import type { Content } from "../data/content";
import { Em } from "./ui";

export default function Faq({ t }: { t: Content }) {
  const f = t.faq;
  return (
    <section id="perguntas" aria-labelledby="faq-titulo" className="section-pad fit-section bg-ivory">
      <div className="container-site">
        <div className="max-w-[46rem]">
          <h2 id="faq-titulo" data-split className="h2-section">
            <Em text={f.titulo} />
          </h2>
          <p
            data-reveal
            className="mt-5 text-[1.0625rem] leading-[1.7] lg:mt-[clamp(0.6rem,2svh,1.25rem)] lg:text-[clamp(0.9rem,2.1svh,1.0625rem)] lg:leading-[1.6]"
          >
            {f.intro}
          </p>
        </div>

        <div data-stagger className="mt-8 grid items-start gap-x-12 lg:mt-[clamp(1rem,3.5svh,2.25rem)] lg:grid-cols-2">
          {f.itens.map((item) => (
            <details
              key={item.pergunta}
              data-reveal-item
              className="faq-item border-t border-teal/20 last:border-b lg:[&:nth-last-child(2)]:border-b"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-[clamp(0.8rem,2.3svh,1.25rem)] [&::-webkit-details-marker]:hidden">
                <span className="font-serif text-[1.15rem] leading-[1.3] text-ink lg:text-[clamp(0.98rem,2.3svh,1.2rem)]">{item.pergunta}</span>
                <span aria-hidden="true" className="faq-mais relative mt-1.5 size-4 shrink-0 text-teal" />
              </summary>
              <p className="pb-5 pr-8 text-[1rem] leading-[1.7] text-text lg:text-[clamp(0.88rem,2svh,1rem)] lg:leading-[1.6]">{item.resposta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
