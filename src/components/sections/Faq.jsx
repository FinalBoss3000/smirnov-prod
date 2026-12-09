import { FAQ } from '@/content/site';
import PxAccordion from '@/components/ui/px-accordion';

const ITEMS = FAQ.map((f) => ({ title: f.q, content: f.a }));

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

        <PxAccordion items={ITEMS} defaultValue={[ITEMS[0].title]} className="mt-10" />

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
