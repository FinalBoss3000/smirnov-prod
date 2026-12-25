import { FAQ } from '@/content/site';
import PxAccordion from '@/components/ui/px-accordion';
import { useSite } from '@/lib/site-state';

export default function Faq() {
  const { lang, t } = useSite();
  const ITEMS = FAQ[lang].map((f) => ({ title: f.q, content: f.a }));
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-24 md:py-32">
      <div className="wrap max-w-[860px]">
        <div className="flex flex-col items-center text-center">
          <span className="badge">
            <span className="dot" aria-hidden="true" />
            {t('שאלות', 'FAQ')}
          </span>
          <h2 id="faq-title" className="section-title mt-6">
            {t('שאלות שחוזרות אלינו', 'Questions we hear a lot')}
          </h2>
        </div>

        <PxAccordion key={lang} items={ITEMS} defaultValue={[ITEMS[0].title]} className="mt-10" />

        <p className="mt-8 text-center text-muted">
          {t('לא מצאתם תשובה?', "Didn't find your answer?")}{' '}
          <a href="#contact" className="font-bold text-ink underline decoration-brand decoration-[3px] underline-offset-4">
            {t('כתבו לנו', 'Write to us')}
          </a>
        </p>
      </div>
    </section>
  );
}
