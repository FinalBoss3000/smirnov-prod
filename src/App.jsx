import { MotionConfig } from 'framer-motion';
import { SiteProvider, useSite } from '@/lib/site-state';
import { whatsappHref } from '@/content/site';
import { WhatsAppIcon, whatsappLinkProps } from '@/components/brand';
import Navbar from '@/components/sections/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Founder from '@/components/sections/Founder';
import Works from '@/components/sections/Works';
import Testimonials from '@/components/sections/Testimonials';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import CookieConsent from '@/components/compliance/CookieConsent';
import AccessibilityWidget from '@/components/compliance/AccessibilityWidget';
import LegalDialog from '@/components/compliance/LegalDialog';

function Page() {
  const { motionAllowed, consent, lang, t } = useSite();
  return (
    <MotionConfig reducedMotion={motionAllowed ? 'never' : 'always'}>
      <a
        href="#main"
        className="sr-only-focusable fixed start-4 top-3 z-[200] rounded-full bg-brand px-5 py-3 font-bold text-black"
      >
        {t('דילוג לתוכן', 'Skip to content')}
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Founder />
        <Works />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <div aria-hidden="true" className="lang-veil" />

      {/* Shown once the cookie notice is answered, so the two never stack on a phone */}
      {consent && (
        <a
          {...whatsappLinkProps(whatsappHref(lang))}
          data-lang-fade
          className="float-btn end-5 bg-[#25D366] text-black"
          aria-label={t('שיחה בוואטסאפ', 'Chat on WhatsApp')}
        >
          <WhatsAppIcon className="h-7 w-7" />
        </a>
      )}
      <AccessibilityWidget />
      <CookieConsent />
      <LegalDialog />
    </MotionConfig>
  );
}

export default function App() {
  return (
    <SiteProvider>
      <Page />
    </SiteProvider>
  );
}
