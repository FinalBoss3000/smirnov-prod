import { Plus } from 'lucide-react';
import { FAQ } from '@/content/site';

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-24 md:py-32">
      <div className="wrap max-w-[860px]">
        <div className="flex flex-col items-center text-center">
          <span className="badge">
            <span className="dot" aria-hidden="true" />
            שאלות
          </span>
          <h2 id="faq-title" className="section-title mt-6">
            שאלות שחוזרות אלינו
          </h2>
        </div>

        <div className="mt-12 border-t border-line">
          {FAQ.map((f) => (
            <details key={f.q} className="group border-b border-line">
              <summary className="flex min-h-[68px] cursor-pointer list-none items-center justify-between gap-6 py-4 text-[1.15rem] font-bold transition-colors hover:text-[#007a8f] [&::-webkit-details-marker]:hidden">
                <span>{f.q}</span>
                <Plus className="h-5 w-5 shrink-0 transition-transform duration-300 group-open:rotate-45" aria-hidden="true" />
              </summary>
              <p className="max-w-[46em] pb-6 text-[1.05rem] leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>

        <p className="mt-8 text-center text-muted">
          לא מצאתם תשובה?{' '}
          <a href="#contact" className="font-bold text-ink underline decoration-brand decoration-[3px] underline-offset-4">
            כתבו לנו
          </a>
        </p>
      </div>
    </section>
  );
}
