import { CONTACT_EMAIL, LEGAL } from '@/content/site';
import { BrandName } from '../brand';
import { useSite } from '@/lib/site-state';
import Sheet from './Sheet';

/* Shows a value from LEGAL in site.js, or a visible reminder that it still has to be filled in. */
function V({ v, what, en = false }) {
  return v ? <>{v}</> : <span className="missing">{en ? `[To be completed: ${what}]` : `[יש להשלים: ${what}]`}</span>;
}

const Mail = () => <a href={`mailto:${CONTACT_EMAIL}`} dir="ltr">{CONTACT_EMAIL}</a>;

const DOCS_HE = {
  privacy: {
    title: 'מדיניות פרטיות',
    body: () => (
      <>
        <p>
          מדיניות זו מסבירה איזה מידע אישי נאסף באתר <BrandName />, למה, ומה הזכויות שלכם. היא נכתבה בהתאם לחוק הגנת הפרטיות,
          התשמ״א-1981 ותקנותיו. המדיניות מנוסחת בלשון רבים ומתייחסת לכל המגדרים.
        </p>

        <h3>מי אחראי על המידע</h3>
        <p>
          <BrandName />, בבעלות <V v={LEGAL.ownerName} what="שם בעל/ת העסק" />, עוסק/ח.פ. <V v={LEGAL.businessId} what="מספר עוסק" />.
          ליצירת קשר בנושאי פרטיות: <Mail />, כתובת: <V v={LEGAL.mailingAddress} what="כתובת למשלוח דואר" />.
        </p>

        <h3>איזה מידע נאסף</h3>
        <ul>
          <li><strong>טופס יצירת קשר:</strong> שם, טלפון, ואם תבחרו גם אימייל, שם העסק ותוכן ההודעה.</li>
          <li><strong>וואטסאפ ואימייל:</strong> אם תפנו אלינו בדרכים האלה, נקבל את מה שתשלחו. השימוש בוואטסאפ כפוף גם למדיניות של WhatsApp (Meta).</li>
          <li><strong>מידע טכני:</strong> שרתי האחסון של האתר (Cloudflare) רושמים באופן אוטומטי נתונים טכניים כמו כתובת IP וסוג הדפדפן, לצורכי אבטחה ותפעול.</li>
          <li><strong>העדפות בדפדפן:</strong> בחירת העוגיות, הגדרות הנגישות ושפת האתר נשמרות אצלכם בדפדפן (localStorage) ולא נשלחות אלינו.</li>
        </ul>

        <h3>למה אנחנו משתמשים במידע</h3>
        <ul>
          <li>כדי לחזור אליכם בנוגע לפנייה, להבין מה אתם צריכים ולתת הצעת מחיר.</li>
          <li>כדי לתת את השירות אם נעבוד יחד, ולנהל את הקשר העסקי.</li>
          <li>כדי לשמור על אבטחת האתר ולתפעל אותו.</li>
        </ul>
        <p>
          לא נשלח לכם דיוור או פרסומת בלי הסכמה מפורשת ונפרדת, בהתאם לסעיף 30א לחוק התקשורת (בזק ושידורים). לא נמכור ולא
          נשכיר את המידע לאף אחד.
        </p>

        <h3>האם חובה למסור את המידע</h3>
        <p>אין חובה חוקית למסור מידע. בלי שם ודרך ליצירת קשר לא נוכל לחזור אליכם.</p>

        <h3>למי המידע מועבר</h3>
        <ul>
          <li><strong>Google:</strong> פרטי הטופס נשלחים אלינו בדוא״ל דרך Google Apps Script ו-Gmail.</li>
          <li><strong>Cloudflare:</strong> ספק האחסון של האתר.</li>
          <li><strong>שירותי וידאו</strong> (Instagram, TikTok, YouTube, Wistia, Vimeo, Google Drive): רק אם תאשרו הצגת סרטון. ראו מדיניות העוגיות.</li>
          <li>רשויות, אם החוק מחייב זאת.</li>
        </ul>
        <p>חלק מהספקים האלה שומרים מידע על שרתים מחוץ לישראל, בהתאם להוראות הדין החלות על העברת מידע לחו״ל.</p>

        <h3>כמה זמן נשמור את המידע</h3>
        <p>רק כל עוד הוא נחוץ לטיפול בפנייה ולקשר העסקי, או כנדרש על פי דין (למשל רישומים לצורכי מס). לאחר מכן נמחק אותו.</p>

        <h3>אבטחת מידע</h3>
        <p>האתר מוגש בחיבור מוצפן (HTTPS), והגישה למידע מוגבלת למי שצריך אותו לטיפול בפנייה. אין אבטחה מושלמת, אבל אנחנו נוקטים אמצעים סבירים כדי להגן על המידע.</p>

        <h3>הזכויות שלכם</h3>
        <p>
          לפי חוק הגנת הפרטיות אתם רשאים לעיין במידע שלכם שנמצא אצלנו, לבקש לתקן או למחוק אותו, ולבקש שלא נפנה אליכם בדיוור.
          פנו אלינו ב-<Mail /> ונטפל בבקשה. אם לדעתכם לא טיפלנו כראוי, אפשר לפנות לרשות להגנת הפרטיות.
        </p>

        <h3>קטינים</h3>
        <p>האתר מיועד לבעלי עסקים ואינו מיועד לקטינים.</p>

        <h3>שינויים</h3>
        <p>נעדכן את המדיניות כשמשהו משתנה. עדכון אחרון: {LEGAL.lastUpdated}.</p>
      </>
    ),
  },

  cookies: {
    title: 'מדיניות עוגיות',
    body: () => (
      <>
        <h3>מה נשמר אצלכם בדפדפן</h3>
        <p>האתר לא משתמש בעוגיות משלו. הוא שומר בדפדפן (localStorage) שלושה פריטים בלבד, שנחוצים לפעולתו:</p>
        <ul>
          <li><code dir="ltr">deymzzz-consent</code> — הבחירה שלכם לגבי עוגיות ותוכן מדיה חיצוני, ותאריך הבחירה.</li>
          <li><code dir="ltr">deymzzz-a11y</code> — הגדרות הנגישות שבחרתם, אם בחרתם.</li>
          <li><code dir="ltr">deymzzz-lang</code> — שפת האתר שבחרתם (עברית או אנגלית).</li>
        </ul>
        <p>המידע הזה לא נשלח אלינו ולא לאף אחד אחר.</p>

        <h3>תוכן מדיה חיצוני</h3>
        <p>
          חלק מהסרטונים באתר מתארחים ב-Instagram, TikTok, YouTube, Wistia, Vimeo או Google Drive. כשסרטון כזה נטען, השירות
          מקבל את כתובת ה-IP שלכם ועשוי לשמור עוגיות לפי המדיניות שלו. לכן סרטונים כאלה נטענים רק אחרי שאישרתם: באופן כללי
          (״אישור הכל״) או לסרטון מסוים. YouTube נטען במצב פרטיות מוגברת (youtube-nocookie).
        </p>

        <h3>מה אין באתר</h3>
        <ul>
          <li>אין כלי סטטיסטיקה (כמו Google Analytics).</li>
          <li>אין עוגיות פרסום, רימרקטינג או פיקסלים של רשתות חברתיות.</li>
          <li>הגופנים שמורים על שרת האתר ולא נטענים מ-Google Fonts.</li>
        </ul>

        <h3>איך משנים את הבחירה</h3>
        <p>
          בכל רגע דרך ״הגדרות עוגיות״ בתחתית העמוד. אפשר גם למחוק את המידע השמור בהגדרות הדפדפן (ניקוי נתוני אתרים).
        </p>
        <p>שאלות: <Mail />. עדכון אחרון: {LEGAL.lastUpdated}.</p>
      </>
    ),
  },

  accessibility: {
    title: 'הצהרת נגישות',
    body: () => (
      <>
        <p>
          אנחנו ב-<BrandName /> רוצים שכל אחד ואחת יוכלו להשתמש באתר, כולל אנשים עם מוגבלות. האתר הונגש בהתאם לתקנות שוויון זכויות
          לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע״ג-2013.
        </p>

        <h3>רמת הנגישות</h3>
        <p>
          האתר נבנה לפי התקן הישראלי ת״י 5568 ברמה AA, ולפי הנחיות WCAG 2.1 ברמה AA של ארגון W3C.
        </p>

        <h3>מה עשינו באתר</h3>
        <ul>
          <li>מבנה כותרות ותגיות סמנטיות, ותמיכה בקוראי מסך.</li>
          <li>ניווט מלא במקלדת, קישור ״דילוג לתוכן״ וסימון פוקוס ברור.</li>
          <li>ניגודיות צבעים מספקת בין טקסט לרקע.</li>
          <li>טקסט חלופי לתמונות, ותוויות ברורות לכל שדה בטופס, עם הודעות שגיאה ליד השדה.</li>
          <li>אפשרות לעצור את השאלות המתחלפות בראש העמוד ואת הגלילה האוטומטית של העבודות.</li>
          <li>כיבוד הגדרת ״הפחתת תנועה״ של מערכת ההפעלה.</li>
          <li>תצוגה מותאמת לנייד, וטקסט שאפשר להגדיל עד 200% בלי לאבד תוכן.</li>
        </ul>

        <h3>תפריט הנגישות</h3>
        <p>
          בכפתור הנגישות בפינת המסך: הגדלת טקסט, ניגודיות גבוהה, גווני אפור, הדגשת קישורים, גופן קריא, ריווח טקסט, עצירת
          אנימציות, סמן גדול וסרגל קריאה. ההגדרות נשמרות בדפדפן.
        </p>

        <h3>דפדפנים שנבדקו</h3>
        <p>Chrome, Safari, Firefox ו-Edge בגרסאותיהם העדכניות, במחשב ובנייד.</p>

        <h3>מגבלות ידועות</h3>
        <ul>
          <li>
            סרטונים שמתארחים בשירותים חיצוניים (Instagram, TikTok, YouTube ועוד) מוצגים בנגן של השירות, ונגישות הנגן תלויה בו.
          </li>
          <li>ייתכן שחלק מהסרטונים בתיק העבודות אינם כוללים כתוביות. נשמח לשלוח תיאור מילולי של כל סרטון לפי בקשה.</li>
        </ul>

        <h3>נתקלתם בבעיה?</h3>
        <p>
          אם משהו באתר לא נגיש לכם, נשמח לשמוע ולתקן. רכז/ת הנגישות: <V v={LEGAL.accessibilityCoordinator} what="שם רכז/ת הנגישות" />
          <br />
          טלפון: <span dir="ltr">{LEGAL.accessibilityPhone}</span>
          <br />
          אימייל: <Mail />
          <br />
          כתובת למשלוח דואר: <V v={LEGAL.mailingAddress} what="כתובת למשלוח דואר" />
        </p>
        <p>הצהרה זו עודכנה בתאריך {LEGAL.lastUpdated}.</p>
      </>
    ),
  },

  terms: {
    title: 'תנאי שימוש',
    body: () => (
      <>
        <p>
          השימוש באתר <BrandName /> כפוף לתנאים האלה. הם מנוסחים בלשון רבים ומתייחסים לכל המגדרים. השימוש באתר מהווה הסכמה להם.
        </p>

        <h3>המידע באתר</h3>
        <p>
          המידע באתר נועד להציג את השירותים שלנו ואינו מהווה הצעה מחייבת. היקף העבודה, המחיר ולוחות הזמנים נקבעים בהצעת מחיר
          אישית ובהסכמה בכתב.
        </p>

        <h3>קניין רוחני</h3>
        <p>
          הלוגו, העיצוב, הטקסטים והסרטונים באתר שייכים ל-<BrandName /> או ללקוחות שלנו, והם מוצגים ברשותם. אין להעתיק, להפיץ או
          להשתמש בהם בלי אישור בכתב.
        </p>

        <h3>קישורים ותוכן של צד שלישי</h3>
        <p>
          באתר יש קישורים ונגנים של שירותים חיצוניים (כמו Instagram, TikTok, YouTube ו-WhatsApp). איננו אחראים לתוכן או למדיניות
          של השירותים האלה.
        </p>

        <h3>אחריות</h3>
        <p>
          אנחנו עושים מאמץ שהמידע באתר יהיה מדויק והאתר יפעל כראוי, אבל האתר מוצג כפי שהוא (AS IS), ולא נהיה אחראים לנזק
          שנגרם מהשימוש בו, ככל שהדין מאפשר.
        </p>

        <h3>פרטיות ונגישות</h3>
        <p>ראו את מדיניות הפרטיות, מדיניות העוגיות והצהרת הנגישות בתחתית העמוד.</p>

        <h3>דין וסמכות שיפוט</h3>
        <p>על התנאים חלים דיני מדינת ישראל, וסמכות השיפוט נתונה לבתי המשפט המוסמכים בישראל.</p>

        <h3>פרטי העסק</h3>
        <p>
          <BrandName />, <V v={LEGAL.ownerName} what="שם בעל/ת העסק" />, עוסק/ח.פ. <V v={LEGAL.businessId} what="מספר עוסק" />,{' '}
          <V v={LEGAL.mailingAddress} what="כתובת" />. אימייל: <Mail />.
        </p>
        <p>עדכון אחרון: {LEGAL.lastUpdated}.</p>
      </>
    ),
  },
};

/* English versions: a courtesy translation. The Hebrew text is the binding one. */
const Translated = () => (
  <p className="rounded-xl bg-paper px-4 py-3 text-sm">
    This is an English translation provided for convenience. If there is any difference between the versions, the Hebrew
    version applies.
  </p>
);

const DOCS_EN = {
  privacy: {
    title: 'Privacy policy',
    body: () => (
      <>
        <Translated />
        <p>
          This policy explains what personal information the <BrandName /> website collects, why, and what your rights are. It
          was written in accordance with the Israeli Protection of Privacy Law, 5741-1981, and its regulations.
        </p>

        <h3>Who is responsible for the information</h3>
        <p>
          <BrandName />, owned by <V en v={LEGAL.ownerName} what="business owner's name" />, business ID{' '}
          <V en v={LEGAL.businessId} what="business ID number" />. For privacy matters: <Mail />, address:{' '}
          <V en v={LEGAL.mailingAddress} what="mailing address" />.
        </p>

        <h3>What information we collect</h3>
        <ul>
          <li><strong>Contact form:</strong> your name and phone number and, if you choose, your email, business name and message.</li>
          <li><strong>WhatsApp and email:</strong> if you contact us this way, we receive whatever you send. Use of WhatsApp is also subject to WhatsApp's (Meta's) policy.</li>
          <li><strong>Technical information:</strong> the site's hosting servers (Cloudflare) automatically log technical data such as IP address and browser type, for security and operation.</li>
          <li><strong>Browser preferences:</strong> your cookie choice, accessibility settings and site language are stored in your own browser (localStorage) and are not sent to us.</li>
        </ul>

        <h3>How we use the information</h3>
        <ul>
          <li>To get back to you about your enquiry, understand what you need and send you a quote.</li>
          <li>To provide our services if we work together, and to manage the business relationship.</li>
          <li>To keep the site secure and running.</li>
        </ul>
        <p>
          We will not send you newsletters or advertising without your separate, explicit consent, in accordance with section
          30A of the Israeli Communications (Telecommunications and Broadcasting) Law. We will never sell or rent your
          information to anyone.
        </p>

        <h3>Do you have to give us this information?</h3>
        <p>There is no legal obligation to give us any information. Without a name and a way to reach you, we can't get back to you.</p>

        <h3>Who we share information with</h3>
        <ul>
          <li><strong>Google:</strong> contact form details are sent to us by email through Google Apps Script and Gmail.</li>
          <li><strong>Cloudflare:</strong> the site's hosting provider.</li>
          <li><strong>Video services</strong> (Instagram, TikTok, YouTube, Wistia, Vimeo, Google Drive): only if you allow a video to be shown. See the cookie policy.</li>
          <li>Authorities, where the law requires it.</li>
        </ul>
        <p>Some of these providers store information on servers outside Israel, in accordance with the rules that apply to transferring data abroad.</p>

        <h3>How long we keep information</h3>
        <p>Only as long as it is needed to handle your enquiry and our business relationship, or as required by law (for example, tax records). After that we delete it.</p>

        <h3>Security</h3>
        <p>The site is served over an encrypted connection (HTTPS), and access to information is limited to those who need it to handle your enquiry. No security is perfect, but we take reasonable measures to protect your information.</p>

        <h3>Your rights</h3>
        <p>
          Under the Protection of Privacy Law you may review the information we hold about you, ask us to correct or delete it,
          and ask us not to send you marketing. Write to us at <Mail /> and we will handle your request. If you believe we have
          not handled it properly, you can contact the Israeli Privacy Protection Authority.
        </p>

        <h3>Minors</h3>
        <p>The site is intended for business owners and is not intended for minors.</p>

        <h3>Changes</h3>
        <p>We will update this policy when something changes. Last updated: {LEGAL.lastUpdated}.</p>
      </>
    ),
  },

  cookies: {
    title: 'Cookie policy',
    body: () => (
      <>
        <Translated />
        <h3>What is stored in your browser</h3>
        <p>The site does not set cookies of its own. It stores only three items in your browser (localStorage), all needed for it to work:</p>
        <ul>
          <li><code>deymzzz-consent</code> — your choice about cookies and external media, and the date you made it.</li>
          <li><code>deymzzz-a11y</code> — the accessibility settings you chose, if any.</li>
          <li><code>deymzzz-lang</code> — the site language you chose (Hebrew or English).</li>
        </ul>
        <p>This information is not sent to us or to anyone else.</p>

        <h3>External media</h3>
        <p>
          Some videos on the site are hosted on Instagram, TikTok, YouTube, Wistia, Vimeo or Google Drive. When such a video
          loads, the service receives your IP address and may set cookies under its own policy. That is why these videos load
          only after you allow it: in general ("Accept all") or for a single video. YouTube loads in privacy-enhanced mode
          (youtube-nocookie).
        </p>

        <h3>What the site does not use</h3>
        <ul>
          <li>No analytics tools (such as Google Analytics).</li>
          <li>No advertising, remarketing cookies or social media pixels.</li>
          <li>Fonts are served from the site's own server, not from Google Fonts.</li>
        </ul>

        <h3>How to change your choice</h3>
        <p>At any time through "Cookie settings" at the bottom of the page. You can also delete stored data in your browser settings (clear site data).</p>
        <p>Questions: <Mail />. Last updated: {LEGAL.lastUpdated}.</p>
      </>
    ),
  },

  accessibility: {
    title: 'Accessibility statement',
    body: () => (
      <>
        <Translated />
        <p>
          At <BrandName /> we want everyone to be able to use our website, including people with disabilities. The site was made
          accessible in accordance with the Israeli Equal Rights for Persons with Disabilities (Service Accessibility
          Adjustments) Regulations, 5773-2013.
        </p>

        <h3>Accessibility level</h3>
        <p>The site was built to Israeli Standard SI 5568 at level AA, and to the W3C's WCAG 2.1 guidelines at level AA.</p>

        <h3>What we did</h3>
        <ul>
          <li>A clear heading structure and semantic markup, with screen reader support.</li>
          <li>Full keyboard navigation, a "Skip to content" link and a clear focus indicator.</li>
          <li>Sufficient colour contrast between text and background.</li>
          <li>Alternative text for images, clear labels for every form field and error messages next to the field.</li>
          <li>Controls to pause the rotating questions at the top of the page and the auto-scrolling of the work carousel.</li>
          <li>Respect for your operating system's "reduce motion" setting.</li>
          <li>A mobile-friendly layout, with text that can be enlarged up to 200% without losing content.</li>
        </ul>

        <h3>The accessibility menu</h3>
        <p>
          Through the accessibility button at the edge of the screen: larger text, high contrast, grayscale, highlighted links, a
          readable font, text spacing, stopping animations, a big cursor and a reading guide. Your settings are saved in your
          browser.
        </p>

        <h3>Browsers tested</h3>
        <p>The latest versions of Chrome, Safari, Firefox and Edge, on desktop and mobile.</p>

        <h3>Known limitations</h3>
        <ul>
          <li>Videos hosted on external services (Instagram, TikTok, YouTube and others) play in that service's player, and the player's accessibility depends on it.</li>
          <li>Some videos in the portfolio may not include captions. We will gladly send a written description of any video on request.</li>
        </ul>

        <h3>Found a problem?</h3>
        <p>
          If something on the site isn't accessible to you, we want to hear about it and fix it. Accessibility coordinator:{' '}
          <V en v={LEGAL.accessibilityCoordinator} what="accessibility coordinator's name" />
          <br />
          Phone: <span dir="ltr">{LEGAL.accessibilityPhone}</span>
          <br />
          Email: <Mail />
          <br />
          Mailing address: <V en v={LEGAL.mailingAddress} what="mailing address" />
        </p>
        <p>This statement was last updated on {LEGAL.lastUpdated}.</p>
      </>
    ),
  },

  terms: {
    title: 'Terms of use',
    body: () => (
      <>
        <Translated />
        <p>Use of the <BrandName /> website is subject to these terms. By using the site, you agree to them.</p>

        <h3>Information on the site</h3>
        <p>
          The information on the site presents our services and is not a binding offer. The scope of work, price and timeline are
          set in a personal quote and agreed in writing.
        </p>

        <h3>Intellectual property</h3>
        <p>
          The logo, design, texts and videos on the site belong to <BrandName /> or to our clients, and are shown with their
          permission. They may not be copied, distributed or used without written permission.
        </p>

        <h3>Third-party links and content</h3>
        <p>
          The site includes links to and players from external services (such as Instagram, TikTok, YouTube and WhatsApp). We are
          not responsible for the content or policies of those services.
        </p>

        <h3>Liability</h3>
        <p>
          We make every effort to keep the information on the site accurate and the site working properly, but the site is
          provided "as is", and to the extent the law allows, we are not liable for damage caused by its use.
        </p>

        <h3>Privacy and accessibility</h3>
        <p>See the privacy policy, cookie policy and accessibility statement at the bottom of the page.</p>

        <h3>Governing law and jurisdiction</h3>
        <p>These terms are governed by the laws of the State of Israel, and the competent courts in Israel have exclusive jurisdiction.</p>

        <h3>Business details</h3>
        <p>
          <BrandName />, <V en v={LEGAL.ownerName} what="business owner's name" />, business ID{' '}
          <V en v={LEGAL.businessId} what="business ID number" />, <V en v={LEGAL.mailingAddress} what="address" />. Email:{' '}
          <Mail />.
        </p>
        <p>Last updated: {LEGAL.lastUpdated}.</p>
      </>
    ),
  },
};

export default function LegalDialog() {
  const { legal, closeLegal, lang } = useSite();
  const DOCS = lang === 'en' ? DOCS_EN : DOCS_HE;
  const doc = legal ? DOCS[legal] : null;
  return (
    <Sheet open={!!doc} onOpenChange={(o) => !o && closeLegal()} title={doc?.title ?? ''} wide>
      <div className="legal">{doc?.body()}</div>
    </Sheet>
  );
}
