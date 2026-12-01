import { mensagens, whatsappUrl } from "../data/clinic";
import type { Content } from "../data/content";
import { Em, WhatsAppButton } from "./ui";

export default function ComoFunciona({ t }: { t: Content }) {
  const c = t.comoFunciona;
  return (
    <section id="como-funciona" className="section-pad fit-section bg-ivory">
      <div className="container-site">
        <div className="lg:grid lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-5">
            <h2 data-split className="h2-section max-w-[20ch]">
              <Em text={c.titulo} />
            </h2>
            <ul data-stagger className="mt-8 lg:mt-[clamp(1rem,3.5svh,2rem)]">
              {c.itens.map((item) => (
                <li
                  key={item}
                  data-reveal-item
                  className="flex items-baseline gap-4 border-t border-teal/20 py-[clamp(0.6rem,1.9svh,1rem)] last:border-b"
                >
                  <span aria-hidden="true" className="h-px w-5 shrink-0 translate-y-[-0.35em] bg-teal" />
                  <span className="font-serif text-[1.15rem] leading-[1.3] text-ink lg:text-[clamp(0.95rem,2.4svh,1.2rem)]">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-14 lg:col-span-7 lg:mt-0">
            <h3 data-reveal className="font-serif text-[1.6rem] leading-tight text-ink lg:text-[clamp(1.3rem,3.4svh,2rem)]">
              <Em text={`*${c.comecar.titulo}*`} />
            </h3>
            <ol data-stagger className="mt-6 lg:mt-[clamp(0.75rem,2.5svh,1.5rem)]">
              {c.comecar.passos.map((p, i) => (
                <li
                  key={p.titulo}
                  data-reveal-item
                  className="grid grid-cols-[2.75rem_1fr] gap-x-4 border-t border-teal/20 py-[clamp(0.7rem,2.2svh,1.25rem)] last:border-b"
                >
                  <span aria-hidden="true" className="font-serif text-[1.9rem] italic leading-none text-teal lg:text-[clamp(1.5rem,3.6svh,2.1rem)]">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-serif text-[1.2rem] leading-tight text-ink lg:text-[clamp(1.02rem,2.5svh,1.3rem)]">
                      <span className="sr-only">{i + 1}. </span>
                      {p.titulo}
                    </p>
                    <p className="mt-1.5 text-[1rem] leading-[1.6] text-text lg:text-[clamp(0.84rem,1.95svh,1rem)] lg:leading-[1.55]">{p.texto}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p data-reveal className="mt-5 text-[0.95rem] text-muted lg:mt-[clamp(0.6rem,2svh,1.25rem)]">
              {c.texto}
            </p>
            <div data-reveal className="mt-6 lg:mt-[clamp(0.75rem,2.5svh,1.5rem)]">
              <WhatsAppButton href={whatsappUrl(mensagens.contato)}>{t.botoes.agendar}</WhatsAppButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
