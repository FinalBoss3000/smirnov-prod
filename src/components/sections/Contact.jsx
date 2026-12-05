import { useRef, useState } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import { CONTACT_EMAIL, FORM_ENDPOINT, whatsappHref } from '@/content/site';
import { useSite } from '@/lib/site-state';
import { WhatsAppIcon, whatsappLinkProps } from '../brand';

const EMPTY = { name: '', phone: '', email: '', business: '', message: '', consent: false, website: '' };

function validate(f) {
  const e = {};
  if (f.name.trim().length < 2) e.name = 'נא לכתוב שם';
  const digits = f.phone.replace(/\D/g, '');
  if (!/^(0\d{8,9}|972\d{8,9}|\d{9,15})$/.test(digits)) e.phone = 'נא לכתוב מספר טלפון תקין, למשל 050-1234567';
  if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'כתובת האימייל לא נראית תקינה';
  if (f.message.trim().length < 5) e.message = 'ספרו לנו בכמה מילים מה אתם צריכים';
  if (!f.consent) e.consent = 'כדי לשלוח צריך לאשר את מדיניות הפרטיות';
  return e;
}

export default function Contact() {
  const { openLegal } = useSite();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed
  const formRef = useRef(null);
  const statusRef = useRef(null);

  const set = (k) => (e) => {
    const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    const firstBad = Object.keys(found)[0];
    if (firstBad) {
      formRef.current?.querySelector(`[name="${firstBad}"]`)?.focus();
      return;
    }
    if (form.website) return; // spam bot filled the hidden field

    setStatus('sending');
    const message = [form.business.trim() && `עסק: ${form.business.trim()}`, form.message.trim()].filter(Boolean).join('\n\n');
    const params = new URLSearchParams({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim() || 'לא צוין',
      message,
    });

    try {
      const res = await fetch(`${FORM_ENDPOINT}?${params}`, { method: 'GET', redirect: 'follow' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) throw new Error(data.error || `HTTP ${res.status}`);
      setStatus('sent');
      setForm(EMPTY);
    } catch {
      setStatus('failed');
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  const fieldProps = (k) => ({
    id: `f-${k}`,
    name: k,
    value: form[k],
    onChange: set(k),
    'aria-invalid': errors[k] ? 'true' : undefined,
    'aria-describedby': errors[k] ? `f-${k}-err` : undefined,
    className: 'field',
  });

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-16 md:py-24">
      <div className="wrap">
      <div className="on-dark grid gap-12 rounded-[36px] bg-ink p-7 text-white shadow-lift sm:p-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16 lg:p-14">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3.5 py-1.5 text-[0.9rem] font-semibold text-white/85"><span className="dot" aria-hidden="true" />צור קשר</span>
          <h2 id="contact-title" className="section-title mt-6">
            בואו נתחיל
            <br />
            <span className="text-brand">מהסרטון הראשון.</span>
          </h2>
          <p className="mt-6 max-w-[42ch] text-[1.15rem] leading-relaxed text-white/75">
            ספרו לנו בכמה מילים על העסק ומה אתם צריכים. נחזור אליכם, נבין את המטרה ונציע תוכנית עבודה.
          </p>

          <div className="mt-10 flex flex-col gap-3">
            <a {...whatsappLinkProps(whatsappHref())} className="btn btn-primary w-full sm:w-auto sm:self-start">
              <WhatsAppIcon className="h-5 w-5" />
              כתבו לנו בוואטסאפ
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex min-h-[44px] items-center gap-2 self-start font-semibold text-white/85 underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white">
              <Mail className="h-5 w-5" aria-hidden="true" />
              <span dir="ltr">{CONTACT_EMAIL}</span>
            </a>
          </div>
        </div>

        <div>
          {status === 'sent' ? (
            <div
              ref={statusRef}
              tabIndex={-1}
              role="status"
              className="flex flex-col items-start gap-4 rounded-[var(--radius)] border border-brand/40 bg-white/5 p-8 md:p-10"
            >
              <CheckCircle2 className="h-10 w-10 text-brand" aria-hidden="true" />
              <p className="font-display text-2xl font-bold">ההודעה נשלחה. תודה.</p>
              <p className="text-white/75">קיבלנו את הפרטים ונחזור אליכם בהקדם.</p>
              <button type="button" className="btn btn-ghost mt-2" onClick={() => setStatus('idle')}>
                שליחת הודעה נוספת
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={submit} noValidate aria-describedby="form-note" className="relative grid gap-5 sm:grid-cols-2">
              <Field label="שם מלא" required k="name" errors={errors}>
                <input {...fieldProps('name')} type="text" autoComplete="name" required aria-required="true" />
              </Field>
              <Field label="טלפון" required k="phone" errors={errors}>
                <input {...fieldProps('phone')} type="tel" inputMode="tel" autoComplete="tel" dir="ltr" className="field text-right" required aria-required="true" />
              </Field>
              <Field label="אימייל" k="email" errors={errors}>
                <input {...fieldProps('email')} type="email" autoComplete="email" dir="ltr" className="field text-right" />
              </Field>
              <Field label="שם העסק" k="business" errors={errors}>
                <input {...fieldProps('business')} type="text" autoComplete="organization" />
              </Field>
              <Field label="מה אתם צריכים?" required k="message" errors={errors} wide>
                <textarea {...fieldProps('message')} rows={5} className="field resize-y" required aria-required="true" />
              </Field>

              {/* Honeypot: hidden from people and screen readers, bots fill it */}
              <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-px w-px overflow-hidden opacity-0 [clip:rect(0,0,0,0)]">
                <label htmlFor="f-website">אתר</label>
                <input id="f-website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} />
              </div>

              <div className="sm:col-span-2">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={form.consent}
                    onChange={set('consent')}
                    required
                    aria-required="true"
                    aria-invalid={errors.consent ? 'true' : undefined}
                    aria-describedby={errors.consent ? 'f-consent-err' : undefined}
                    className="mt-1 h-5 w-5 shrink-0 accent-[#00D9FF]"
                  />
                  <span className="text-[0.98rem] text-white/85">
                    קראתי את{' '}
                    <button type="button" onClick={() => openLegal('privacy')} className="font-semibold text-white underline underline-offset-4 hover:text-brand">
                      מדיניות הפרטיות
                    </button>{' '}
                    ואני מסכים/ה שהפרטים ישמשו כדי לחזור אליי בנוגע לפנייה. <span aria-hidden="true">*</span>
                  </span>
                </label>
                {errors.consent && <p id="f-consent-err" className="field-error">{errors.consent}</p>}
              </div>

              <p id="form-note" className="text-sm leading-relaxed text-white/60 sm:col-span-2">
                שדות עם * הם שדות חובה. אין חובה חוקית למסור את הפרטים, אבל בלי שם וטלפון לא נוכל לחזור אליכם. הפרטים
                נשלחים אלינו בדוא״ל דרך שירותי Google, ולא נשלח אליכם דיוור שיווקי.
              </p>

              {status === 'failed' && (
                <div ref={statusRef} tabIndex={-1} role="alert" className="rounded-xl border border-[#ff6b6b]/50 bg-[#ff6b6b]/10 p-4 text-[0.98rem] sm:col-span-2">
                  ההודעה לא נשלחה, כנראה בגלל תקלה בחיבור. נסו שוב, או{' '}
                  <a {...whatsappLinkProps(whatsappHref())} className="font-semibold underline underline-offset-4">
                    כתבו לנו בוואטסאפ
                  </a>
                  .
                </div>
              )}

              <div className="sm:col-span-2">
                <button type="submit" disabled={status === 'sending'} className="btn btn-primary w-full sm:w-auto disabled:opacity-60">
                  {status === 'sending' ? 'שולחים…' : 'שליחת הפנייה'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
      </div>
    </section>
  );
}

function Field({ label, required, k, errors, wide, children }) {
  return (
    <div className={wide ? 'sm:col-span-2' : ''}>
      <label htmlFor={`f-${k}`} className="field-label">
        {label}
        {required ? <span aria-hidden="true" className="text-brand"> *</span> : <span className="font-normal text-white/60"> (לא חובה)</span>}
      </label>
      {children}
      {errors[k] && (
        <p id={`f-${k}-err`} className="field-error">
          {errors[k]}
        </p>
      )}
    </div>
  );
}
