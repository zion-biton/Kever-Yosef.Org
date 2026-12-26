# BASE44 — PLAN MODE ONLY. DO NOT BUILD YET.

You are receiving a complete product specification for a production website. **Your first response must be a plan, not a build.**

**PLAN MODE ONLY — do not build yet, do not create pages, entities, automations, or code in this step. First discuss this specification with me:** confirm your understanding, present the proposed information architecture, data model, role/permission model, page inventory, component system, integration points, phased build order, risks, and every open question or ambiguity you find. Wait for my explicit approval of the plan before building anything. When I later approve, build exactly to this specification — the finished product must be launch-ready, not a prototype.

If anything in this specification conflicts with a platform limitation, say so in the plan and propose the closest production-grade alternative. Do not silently simplify, drop, or invent features.

---

# 1. PRODUCT DEFINITION

**Site name (exact, Hebrew):** קבר יוסף הצדיק וקברי הצדיקים בארה״ק - אתר המידע | ׳דורשי יחוּדך׳
**Domain:** kever-yosef.org
**Operating body:** עמותת ׳דורשי יחוּדך׳ — הקרן להנצחת השבטים ויוסף הצדיק
**Language:** Hebrew only at launch, full RTL. Architecture must allow additional languages later without restructuring content.
**Purpose:** The authoritative information, news, and updates home for Joseph's Tomb (קבר יוסף הצדיק) in Shechem and for the tombs of the righteous and holy places across the Land of Israel — beginning with Judea and Samaria and expanding nationwide. At its heart: Joseph's Tomb and the longing to return to it regularly, safely, and with dignity.
**What it is not:** It is not an association brochure site. The association appears as the operating body — its logo, an About page, donation details. Everything else is content, news, and practical visitor information.

**Supreme quality rule:** Nothing on this site may look or read as machine-generated — not the layout, not a single headline, not a button label, not a line of body copy. Every Hebrew text in this specification is final launch copy unless marked as seed content to be edited by the team. Do not rewrite, "improve," shorten, or embellish supplied Hebrew copy. Do not add filler headlines, generic subheadings, or decorative text that does not drive a user action or carry real information. If a text is missing, ask in Plan Mode; never invent it during the build.

**Media rule:** Real photography only. No illustrations, no stock imagery, no generated images anywhere — hero, cards, articles, galleries, empty states. The owner will attach separately: (a) the new site logo in several formats (square, horizontal, symbol-only, transparent background), inspired by the association's logo; (b) the association logo; (c) real photographs from entries to Joseph's Tomb for the home page and article seed content. Design every image slot for real photography with defined aspect ratios, focal-point cropping, alt text, and a photographer-credit field. Where a photo is not yet attached, use a dignified stone-texture placeholder block with the place name — never an illustration.

**Expandability rule:** Build the full backend now, including future modules (own entry registration, ticket sales, transport CRM, voice line) as complete, working systems behind feature flags and role permissions — not as stubs. Public launch enables: content, news, places, entries calendar, donations, users, newsletter, alerts. Future modules stay dormant in the admin until the owner switches them on, but their data model, screens, and flows must already exist and be tested.

---

# 2. DESIGN SYSTEM — CRYSTAL GLASS, JELLY MOTION

The visual language is the current Apple / WhatsApp / Muse interface generation: liquid glass, crystal, jelly physics. It must feel handcrafted and premium — an Israeli news magazine of the highest tier, never a template.

## 2.1 Brand palette (exact tokens)
- `--ink`: #0B0B0F (deep black, header/footer/hero scrim base)
- `--gold`: #C9A227 (brand gold from the association logo)
- `--gold-bright`: #E8C766 (hover/active gold, gradients)
- `--gold-soft`: #F5E7C1 (soft gold surfaces)
- `--stone`: #EFE7D8 (warm stone background sections)
- `--paper`: #FFFFFF
- `--mist`: #F6F4EF (page background)
- `--sky`: #7FB3D5 and `--dusk`: #3B4A6B (artistic accents drawn from night-entry photography)
- `--text`: #17171C, `--muted`: #5C5C66, `--line`: rgba(23,23,28,.10)
- Semantic: success #1E7B4F, warning #B7791F, danger #B3261E, info #2456A6.
Gold is an accent, never a flood. Color and artistry come primarily from the photography; UI surfaces stay clean so the photos carry the emotion. Alternate sections: photo hero → paper → stone → ink, so scrolling feels like a magazine, not a dashboard.

## 2.2 Typography
- Hebrew typeface: a premium, highly legible Hebrew sans with multiple weights (e.g., Heebo / Assistant class; propose the exact font in Plan Mode). Headlines may use a heavier display weight of the same family. No decorative or pseudo-biblical fonts in UI.
- Scale (desktop / mobile): H1 56/36, H2 36/28, H3 24/20, card title 20/18, body 17/16, small 14, caption 12. Line-height 1.55 body, 1.15 headlines.
- Numbers, dates, and times always tabular; Hebrew date first, Gregorian second (e.g., ״א׳ בתמוז תשפ״ז · 16.6.2027״ — format generated from data, never typed by hand).

## 2.3 Crystal-glass components
- **Glass surface:** backdrop-blur 18–24px, saturation 160%, background rgba(255,255,255,.62) on light / rgba(20,20,28,.55) on dark, 1px border rgba(255,255,255,.45), inner top highlight, soft layered shadow. Used for: header on scroll, floating mobile nav, action buttons over photography, sheets, toasts, sticky entry card.
- **Jelly buttons:** every primary/action button is a glass-crystal pill. On press: scale .96 with a spring overshoot back to 1; on long-press drag, the pill stretches slightly toward the finger and springs back on release; a light haptic tick on supported devices. Scroll must never trigger a press. Focus ring: 2px gold offset ring, always visible for keyboard users.
- **Cards:** 20px radius, 1px `--line` border, shadow 0 8px 30px rgba(11,11,15,.08), photo top with 4:3 (place) or 16:10 (article) crop, hover lift 4px with shadow deepening (desktop), press squash (mobile). No gold frames, no ornate borders, no gradient rectangles — cards look like a real news product.
- **Chips/tags:** glass pills, place tag in gold-soft with ink text; category tag in mist with muted text.
- **Sheets/drawers over pages:** filters, share, subscribe-to-place, donation amount confirmation, login, and settings open as bottom sheets (mobile) / side drawers (desktop) above the current page, preserving scroll position and state exactly on close.
- **Motion:** 220–320ms spring curves; hero photo slow parallax; section reveal fade-up 12px once; skeleton loaders shaped like the real cards; reduced-motion media query disables all non-essential motion.

## 2.4 Logo placement (exact)
- **Top-right of the header (RTL start):** the association's ׳דורשי יחוּדך׳ logo in its own style — gold dome over the association name — beside the site name in two lines: line 1 ״קבר יוסף הצדיק וקברי הצדיקים בארה״ק״, line 2 small gold ״אתר המידע · kever-yosef.org״. This lockup is the home link.
- The new site logo (attached separately; a stone cube with a narrower dome centered on its roof, margins on every side — the dome never spans the full width of the cube) is the symbol used for favicon, app icon, social share image, loading state, and footer. Reserve exact slots and sizes for: horizontal lockup, square, symbol-only, transparent PNG/SVG.
- Footer: symbol + site name right; association logo small left with the line ״מופעל על ידי עמותת ׳דורשי יחוּדך׳״.

## 2.5 Layout grid
Desktop: 1240px max content, 24px gutters, 12 columns. Mobile: 16px margins, single column, floating glass pill bottom navigation (בית · חדשות · מקומות · כניסות · עוד) with a jelly indicator that slides and can be dragged between tabs. Header is fixed; on scroll it condenses into glass. Every page has one H1. RTL throughout, including carousels (swipe direction), breadcrumbs, and progress indicators.

---

# 3. GLOBAL CHROME — HEADER, NAVIGATION, FOOTER

## 3.1 Header (desktop, right→left in RTL)
1. Logo lockup (Section 2.4) — home link.
2. Primary nav, exact labels and order: ״דף הבית״ · ״מקומות קדושים״ · ״חדשות ועדכונים״ · ״כניסות קרובות״ · ״מורשת והיסטוריה״ · ״גלריה״ · ״אודות״. Active item: gold underline pill that slides between items.
3. Search icon button (opens full-width glass search sheet: input placeholder ״חיפוש מקום, צדיק, כתבה…״, live results grouped by מקומות / כתבות / כניסות, recent searches for logged-in users).
4. ״אזור אישי״ button (glass pill with person icon). Logged out → login sheet. Logged in → avatar + first name, opens personal drawer.
5. ״תרומה״ primary gold jelly pill with heart icon — always visible, never collapses into a menu.

Mobile header: logo lockup right; search icon and ״תרומה״ pill left. Primary navigation moves to the floating bottom pill; ״עוד״ opens a glass sheet with the full menu, accessibility, contact, and association links.

## 3.2 Breaking-update strip
Directly under the header, only when an urgent update is pinned in the admin: ink strip, gold pulsing dot, exact pattern ״עדכון: {טקסט קצר}״ + link ״לפרטים״. Dismissible per user; expires automatically at the time set in the admin. Never show a strip with placeholder text.

## 3.3 Footer
Four columns (desktop) / stacked accordions (mobile):
- Brand: symbol, site name, one exact line: ״מידע, חדשות ועדכונים על קבר יוסף הצדיק וקברי הצדיקים בארץ הקודש.״
- ״ניווט מהיר״: מקומות קדושים · חדשות ועדכונים · כניסות קרובות · מורשת והיסטוריה · גלריה · תרומה.
- ״מידע למבקר״: הנחיות למבקר · שאלות נפוצות · לוח הילולות · צור קשר.
- ״העמותה״: אודות ׳דורשי יחוּדך׳ · פינת התורמים · הצהרת נגישות · פרטיות ותנאי שימוש.
- Newsletter mini-form: label ״קבלו עדכון כשנפתחת הרשמה לכניסה״, email input placeholder ״כתובת המייל שלכם״, button ״הרשמה לעדכונים״.
- Bottom line: ״© {שנה} קבר יוסף הצדיק וקברי הצדיקים בארה״ק · kever-yosef.org · מופעל על ידי עמותת ׳דורשי יחוּדך׳״ + association logo small.

## 3.4 Floating elements
- Mobile bottom nav pill (Section 2.5).
- ״חזרה למעלה״ glass circle appears after 1200px scroll (desktop bottom-left; mobile above bottom nav).
- Toasts: glass, bottom center, exact confirmations per action (defined per flow below), auto-dismiss 4s, undo where destructive.

---

# 4. HOME PAGE — SECTION BY SECTION

## 4.1 Hero (full-bleed, photo melts into the page)
- Full-viewport-width photograph of Joseph's Tomb at night with worshippers (owner-supplied), height 92vh desktop / 78vh mobile. The photo does **not** sit in a frame and does **not** end at a hard edge: its lower third dissolves through a gradient into the page background, and the headline and action buttons sit on the photograph itself. Slow parallax; a very subtle dark scrim only behind text for legibility.
- Eyebrow chip (glass, gold text): ״שכם · קבר יוסף הצדיק״.
- H1 (exact): ״קבר יוסף הצדיק בשכם״. Second line (exact): ״מורשת, היסטוריה וקדושה״.
- Subline (exact): ״מידע מקיף, עדכונים בזמן אמת וסיפורי קדושה מרחבי יהודה ושומרון״.
- **Four crystal-glass jelly action buttons** in one row (2×2 grid mobile), exact labels and icons: ״כניסה קרובה״ (calendar) → scrolls to / opens entries; ״הרשמה לעדכונים״ (bell) → subscribe sheet; ״תרומה״ (heart) → donate page; ״גלריה״ (camera) → gallery. Gold-tinted glass, ink text, icon right of label in RTL.
- Photo credit caption, bottom corner, 12px, from the media record: ״צילום: {שם הצלם}״.

## 4.2 Next-entry card (overlaps the hero dissolve)
Glass card pulled up over the hero's lower edge. Right side: label ״הכניסה הקרובה״, place name linked, Hebrew + Gregorian date, departure/assembly time, status chip (״ההרשמה פתוחה״ green / ״ההרשמה טרם נפתחה״ stone / ״ההרשמה נסגרה״ muted / ״אזלו המקומות״ danger). Left side: primary button whose label follows status — ״לפרטי הכניסה והרשמה״ / ״הזכירו לי כשנפתחת הרשמה״ / ״ללוח הכניסות המלא״. If no entry is scheduled, the card shows (exact): ״טרם נקבע מועד לכניסה הבאה. הירשמו לעדכונים ותהיו הראשונים לדעת.״ with button ״הרשמה לעדכונים״. Data is fully admin-driven; never hardcode a date.

## 4.3 Live updates + articles (magazine feed)
- Section header: H2 ״כתבות ועדכונים חיים״; live line with green dot: ״עודכן לאחרונה: {שעה} · לפני {X} דקות״ (computed); link left ״לכל העדכונים ←״.
- Layout: one lead article card (large photo, place tag, headline, two-line excerpt, reading time, likes, comments) + grid of article cards (photo, gold place tag, headline, excerpt, time-ago, ״{X} דק׳ קריאה״, heart + count, comment + count). Short updates (מבזקים) render as compact rows with a gold dot and timestamp, interleaved by time.
- Filter chips above the grid: ״הכול״ · ״קבר יוסף״ · ״עדכוני כניסות״ · ״הילולות״ · ״היסטוריה״ · ״גלריות״ — filtering in place without page reload, state preserved on back.
- Button under grid: ״טעינת כתבות נוספות״ (infinite scroll with button fallback; skeleton cards while loading).

## 4.4 Upcoming entries + holy places rail (two-column band)
Right column (wider): H2 ״כניסות קרובות — יומן אירועים״; list rows: date block (Hebrew day/month), place name, time, status chip, remaining-places indicator when registration data exists (״נותרו {X} מקומות״ + thin gold progress bar); row click → event page. Link: ״ללוח הכניסות המלא ←״.
Left column: H2 ״מקומות קדושים ביהודה ושומרון״; horizontal snap-scroll rail of place cards (photo, name, area, next hilula or next entry line, button ״למקום ←״). Rail arrows desktop; swipe mobile.

## 4.5 Heritage band (ink section)
Full-width ink band with a wide archival photograph dissolving at both edges. H2 (exact): ״הדרך חזרה לקבר יוסף״. Paragraph (exact): ״מהבטחת יעקב ליוסף, דרך דורות של עולי רגל, ועד הכניסות המתואמות של ימינו — סיפורו של המקום שעם ישראל לא הפסיק לכסוף אליו.״ Buttons: ״לציר הזמן המלא״ (gold) · ״לארכיון התמונות״ (glass). Three stat chips fed from data (places documented / entries documented / archive photos) with exact labels ״מקומות מתועדים״, ״כניסות מתועדות״, ״תמונות בארכיון״ — real counts only; hide a chip if its count is zero.

## 4.6 Newsletter band
Stone background, centered: H2 (exact) ״אל תפספסו את הכניסה הבאה״. Line (exact): ״המקומות בכניסות אוזלים בתוך שעות. הירשמו וקבלו התראה ברגע שנפתחת הרשמה — לכל כניסה, למקום מסוים, או לחדשות בלבד.״ Email input + button ״הרשמה לעדכונים״; under it three selectable preference chips: ״כל כניסה קרובה״ · ״מקומות שבחרתי״ · ״חדשות שבועיות״. Success toast (exact): ״נרשמתם בהצלחה. שלחנו מייל אישור לכתובת שלכם.״

## 4.7 Donation band
Photo-backed band (real entry photo, gold-tinted scrim). H2 (exact): ״שותפים בשמירה על המקומות הקדושים״. Line (exact): ״התרומה שלכם מממנת תחזוקה, ציוד וכיבוד למבקרים, והסעות מתואמות לקברי הצדיקים.״ Amount quick-pills ₪36 · ₪72 · ₪180 · ₪360 · ״סכום אחר״, each deep-linking into the donation flow with the amount preselected. Button: ״לתרומה מאובטחת״. Small line: ״ניתן להקדיש לעילוי נשמה, לרפואה ולהצלחת. קבלה נשלחת למייל.״

---

# 5. PLACES — INDEX AND PLACE PAGE

## 5.1 Places index (/places)
H1 ״מקומות קדושים וקברי צדיקים״. Filter bar (sticky glass): region chips ״הכול״ · ״שומרון״ · ״יהודה״ · ״בנימין״ · ״ירושלים״ · ״גליל״ · ״דרום״; access filter ״נגיש לציבור״ / ״כניסה מתואמת בלבד״; sort ״לפי אזור״ / ״הילולא קרובה״ / ״כניסה קרובה״; search within places. Grid of place cards: photo, name, figure line (e.g., ״יוסף הצדיק, בנו של יעקב אבינו״), area + nearest town, hilula chip ״הילולא: {תאריך עברי}״, next-entry line when exists, access badge. Empty state (exact): ״לא נמצאו מקומות בסינון זה. נסו אזור אחר.״

## 5.2 Place page (/places/{slug}) — one template, every place
1. **Hero:** full-bleed photo dissolving into the page (same treatment as home), breadcrumb ״בית / מקומות קדושים / {שם}״, H1 place name, figure line, chips: area, access badge, hilula. Action row (glass jelly): ״הרשמה לעדכוני המקום״ (bell) · ״שיתוף״ · ״גלריית המקום״ · and, only for publicly accessible places, ״ניווט למקום״.
2. **Sticky sub-nav** (glass, slides under header): ״על המקום״ · ״הדמות״ · ״היסטוריה״ · ״הילולא ומנהגים״ · ״כניסה קרובה״ · ״חדשות מהמקום״ · ״גלריה וארכיון״. Scroll-spy highlights the current section.
3. **על המקום:** short biography (2–3 lines, larger type) then full rich-text body; key-facts card: ״מיקום״, ״אזור״, ״יום הילולא״, ״גישה״, ״שעות פתיחה״ (accessible places only). For coordinated-only places the access line reads exactly: ״הכניסה בהסעות מאורגנות ובתיאום בלבד. אין להגיע באופן עצמאי.״ — and no map pin, no navigation link, no directions text anywhere on the page.
4. **הדמות:** biography of the figure, ״קווים לדמותו״ bullet list, source verses/quotes in a stone quote card with exact source citation.
5. **היסטוריה:** period-by-period rich text with inline photos and captions + credits.
6. **הילולא ומנהגים:** Hebrew date, customs, what happens on the day, next occurrence computed automatically with countdown line ״בעוד {X} ימים״.
7. **כניסה קרובה:** next event card for this place (same component as home) or the exact empty text from 4.2 adapted with the place name; button ״הזכירו לי כשנפתחת הרשמה ל{שם המקום}״.
8. **חדשות מהמקום:** latest articles/updates tagged to this place or its locality, magazine cards, link ״לכל החדשות מ{שם המקום} ←״.
9. **גלריה וארכיון:** photo grid grouped by year, lightbox with caption, credit, year; documents section when present.
10. **מקומות קרובים:** rail of nearby/related place cards.
11. **Subscribe band:** ״רוצים לדעת ראשונים על כניסה ל{שם המקום}?״ + email/phone field + button ״עדכנו אותי״.

Tagging hierarchy is structural: every article, update, event, photo, and archive item belongs to at least one place; a place page aggregates all of them automatically; a region aggregates its places. Nothing is manually duplicated.

## 5.3 Seed places with launch content (real copy; team will expand)
Create these places with the exact short texts below; long-form fields seeded from the same text and expanded by the team in the admin. Access: C = coordinated entry only, A = publicly accessible.

1. **קבר יוסף הצדיק** — שכם · C · הילולא: א׳ בתמוז. Figure: ״יוסף הצדיק, בנו של יעקב אבינו״. Short: ״בפאתי שכם, בחלקת השדה שקנה יעקב אבינו, נטמן יוסף הצדיק על פי צוואתו: ׳והעליתם את עצמותי מזה׳. המבנה הקיים, קוביית אבן ובראשה כיפה, שומר על המצבה ועל שני עמודי האבן המסורתיים לאפרים ולמנשה. הכניסות למקום מתקיימות בהסעות מאורגנות ובתיאום כוחות הביטחון.״
2. **קבר אלעזר בן אהרן הכהן** — עוורתא, גבעת פינחס · C · הילולא: א׳ באב. Figure: ״אלעזר, הכהן הגדול השני, בנו של אהרן הכהן״. Short: ״בגבעת פינחס שבהר אפרים נקבר אלעזר בן אהרן, ככתוב בסוף ספר יהושע. ביום א׳ באב, יום פטירת אהרן אביו, עולים מתפללים לציונו בכניסה מתואמת.״
3. **קבר איתמר בן אהרן הכהן** — עוורתא · C. Figure: ״איתמר, בנו הצעיר של אהרן הכהן״. Short: ״בלב הכפר עוורתא מצוי ציונו של איתמר בן אהרן הכהן, שעל שמו נקרא היישוב איתמר הסמוך. הכניסה למקום מתואמת ומאובטחת.״
4. **קבר פינחס בן אלעזר ושבעים הזקנים** — עוורתא · C. Figure: ״פינחס הכהן ושבעים זקני ישראל״. Short: ״במבנה הדו־כיפתי ובמערה שלצדו מיוחסים קברי פינחס בן אלעזר ושבעים הזקנים שישבו בבית דינו של משה רבנו במדבר.״
5. **קבר יהושע בן נון** — כיפל חארס (תמנת סרח) · C · הילולא: כ״ו בניסן. Figure: ״יהושע בן נון, תלמידו של משה רבנו וכובש הארץ״. Short: ״בתמנת סרח שבהר אפרים נקבר יהושע בן נון, בנחלתו אשר ביקש. ביום כ״ו בניסן, יום פטירתו, מתקיימת כניסה מתואמת למתפללים.״
6. **קבר כלב בן יפונה** — כיפל חארס · C. Figure: ״כלב בן יפונה, מהמרגלים הנאמנים״. Short: ״לצד קבר יהושע בכיפל חארס מצוי ציונו של כלב בן יפונה, שאמר: ׳עלה נעלה וירשנו אותה כי יכול נוכל לה׳.״
7. **קבר נון אבי יהושע** — כיפל חארס · C. Short: ״בכיפל חארס מיוחס גם קברו של נון, אביו של יהושע בן נון, בסמוך לציון בנו.״
8. **קבר חור ומרים** — כיפל חארס · C · הילולא לפי המסורת: ט״ז בתמוז. Short: ״לפי המסורת, בכיפל חארס קבורים חור בן כלב ומרים הנביאה, אחות משה ואהרן.״
9. **מערת המכפלה** — חברון · A. Figure: ״האבות והאמהות: אברהם ושרה, יצחק ורבקה, יעקב ולאה״. Short: ״בחברון, בחלקה שקנה אברהם אבינו מעפרון החתי, קבורים אבות ואמהות האומה. המבנה האדיר שמעל המערה עומד על תלו אלפי שנים.״
10. **קבר רחל אמנו** — בית לחם · A · הילולא: י״א בחשוון. Short: ״בדרך אפרתה נקברה רחל אמנו, ומצבתה עומדת עד היום כמקום תפילה ובכי לדורות: ׳רחל מבכה על בניה׳.״
11. **קבר שמואל הנביא** — נבי סמואל · A · הילולא: כ״ח באייר. Short: ״ברמה, עירו של שמואל הנביא, מצוי ציונו בראש ההר הצופה על ירושלים.״
12. **קבר עתניאל בן קנז** — חברון · C. Figure: ״עתניאל בן קנז, השופט הראשון״. Short: ״בחברון מיוחס קברו של עתניאל בן קנז, לוכד דביר והשופט הראשון בישראל.״
13. **קבר ישי ורות** — חברון · C. Short: ״בחברון מיוחסים קבריהם של ישי אבי דוד ורות המואבייה, סבתו של דוד המלך.״
14. **קבר אבנר בן נר** — חברון · C. Short: ״בחברון קבור אבנר בן נר, שר צבא שאול, ככתוב: ׳ויקברו את אבנר בחברון׳.״
15. **קברי נתן הנביא וגד החוזה** — חלחול · C. Short: ״בחלחול שבהר חברון מיוחסים קבריהם של נתן הנביא וגד החוזה, נביאי דורו של דוד המלך.״
16. **קבר עמוס הנביא** — תקוע · C. Short: ״בתקוע שבמדבר יהודה מיוחס קברו של עמוס הנביא, מנביאי התרי עשר.״

Mark every seed text in the admin as ״תוכן ראשוני — לעריכה״ so the team knows what still needs their hand. Hilula dates and locations are verified by the team before launch; keep them as editable fields, never hardcoded.

---

# 6. NEWS, ARTICLES, AND UPDATES

## 6.1 News index (/news)
H1 ״חדשות ועדכונים״. Sticky filter bar: category chips ״הכול״ · ״עדכוני כניסות״ · ״הילולות״ · ״היסטוריה ומורשת״ · ״גלריות״ · ״סיפורים מהשטח״; place filter dropdown ״סינון לפי מקום״; search field. Lead story large; then magazine grid; מבזקים as timestamped rows in a side rail on desktop (״עדכונים אחרונים״) and interleaved on mobile. Load-more button ״טעינת כתבות נוספות״.

## 6.2 Article page (/news/{slug})
Breadcrumb; place tag chip(s) linking to place pages; H1; standfirst (excerpt); byline row: author avatar+name or ״מערכת האתר״, publish date+time, ״{X} דק׳ קריאה״; hero photo full-width with caption+credit; rich-text body with inline photos, pull-quotes, embedded gallery, and in-article place card; action bar (sticky glass on mobile): like (heart+count), comment (count, scrolls to comments), share (WhatsApp / copy link / Facebook / X / email), bookmark for logged-in users. Tags row. ״כתבות נוספות מ{שם המקום}״ rail. Comments section: logged-in users comment; guests see exact prompt ״כדי להגיב ולהשתתף בדיון, התחברו לאתר״ + button ״התחברות״. Comment rules line: ״הדיון מתנהל בכבוד. תגובות פוגעניות יוסרו.״

## 6.3 Seed articles (real launch copy, editable)
1. Category עדכוני כניסות, place קבר יוסף — Title: ״הכניסה הלילית לקבר יוסף הסתיימה בשלום״. Excerpt: ״מאות מתפללים נכנסו הלילה לקבר יוסף הצדיק בשכם בהסעות מאורגנות ובתיאום כוחות הביטחון, התפללו על הציון ושבו בשלום.״ Body seed: three short paragraphs in the same register (departure, prayer at the tomb, return + thanks to security forces), written plainly, no superlatives.
2. Category היסטוריה ומורשת, place קבר יוסף — Title: ״שני עמודי האבן: אפרים ומנשה לצד מצבת יוסף״. Excerpt: ״נוסעים מימי הביניים תיארו שני עמודי אבן לצד מצבת יוסף. מה הם מסמלים, ומה נשאר מהם היום?״
3. Category הילולות, place יהושע בן נון — Title: ״כ״ו בניסן בכיפל חארס: הילולת יהושע בן נון״. Excerpt: ״ביום פטירתו של יהושע בן נון עולים מתפללים לציונו בתמנת סרח. כל הפרטים על הכניסה המתואמת.״
4. Category היסטוריה ומורשת, place אלעזר — Title: ״גבעת פינחס: שלושה מעגלים נסגרים בהר אפרים״. Excerpt: ״יוסף בשכם, יהושע בתמנת סרח, אלעזר בגבעת פינחס — הפסוקים האחרונים של ספר יהושע מציירים מפה שלמה של הר אפרים.״
5. Category סיפורים מהשטח, place קבר יוסף — Title: ״׳לא האמנתי שאזכה לעמוד כאן׳: לילה אחד בקבר יוסף״. Excerpt: ״הם יצאו בחצות, נסעו בשיירה מאובטחת, ועמדו מול המצבה עם דמעות בעיניים. שלושה מתפללים מספרים.״
6. Category גלריות, place קבר יוסף — Title: ״גלריה: ליל תפילה בקבר יוסף הצדיק״. Excerpt: ״המבנה, הכיפה והמתפללים — תמונות מהכניסה האחרונה לקבר יוסף בשכם.״

Each seed article ships with the owner-supplied photos attached by the team; until attached, photo slots show the stone placeholder with the article title.

---

# 7. ENTRIES CALENDAR, EVENT PAGE, HERITAGE, GALLERY

## 7.1 Entries calendar (/entries)
H1 ״כניסות קרובות ולוח הילולות״. View toggle: ״רשימה״ / ״לוח חודשי״. Filters: place, type (״כניסה מתואמת״ / ״הילולא״ / ״אירוע״), month. Each event row/card: Hebrew+Gregorian date, place (linked), assembly time, status chip, short instructions line, button per status (״לפרטים והרשמה״ / ״הזכירו לי״ / ״ההרשמה נסגרה״ disabled). Past events collapse under ״כניסות שהיו״ with photo gallery links. Subscribe button top: ״קבלו התראה כשנפתחת הרשמה״.
Registration behavior is configuration-driven per event: (a) external registration link with exact button label set in admin; (b) internal registration (future module, Section 12) with passenger form and barcode; (c) phone registration showing the voice-line number. The public copy never explains internal arrangements; it simply presents the entry, the details, and how to register.

## 7.2 Event page (/entries/{slug})
Hero photo of the place; H1 pattern ״כניסה ל{שם המקום} — {תאריך עברי}״; facts card: ״תאריך״, ״שעת התייצבות״, ״מוקדי יציאה״ (list when published), ״מצב הרשמה״, ״מה להביא״; instructions rich text; registration CTA block (per 7.1 mode); reminder subscribe form (״הזכירו לי יום לפני״); related articles; share bar. After the event: page converts to recap — gallery, article link, ״הכניסה הבאה״ card.

## 7.3 Heritage (/heritage)
H1 ״מורשת והיסטוריה״. Vertical timeline of Joseph's Tomb with era chapters, each: era label, title, text, photo with credit. Seed chapters (titles exact; body seeded short, expanded by team): ״הבטחת יעקב ליוסף״ · ״עולי רגל לאורך הדורות״ · ״המבנה העות׳מאני והמצבה״ · ״הישיבה במתחם״ · ״הנטישה בשנת 2000״ · ״פריצת הדרך מחדש״ · ״הכניסות המתואמות״ · ״כניסות לאור יום״. Below: figure cards linking to place pages; archive teaser linking to gallery-by-year.

## 7.4 Gallery (/gallery)
H1 ״גלריה״. Filters: place, year, type (״תמונות״ / ״מסמכים״ / ״סרטונים״). Masonry grid of real photos; lightbox with caption, credit, place link, share, download-original for logged-in staff only. Every item requires credit; the admin blocks publishing an item without a credit field filled.

## 7.5 Static pages (exact H1s; body managed in admin, seeded)
״אודות ׳דורשי יחוּדך׳״ (association, purposes: maintaining holy places, restoring tombs of the righteous, coordinated transport and visits, equipment and refreshments for visitors, supporting Torah learners and families in need) · ״הנחיות למבקר״ · ״שאלות נפוצות״ (accordion; seed Q&A: how registration works, what to bring, coordinated-only access, donations and receipts, newsletter preferences) · ״צור קשר״ (form: שם מלא, טלפון, מייל, נושא dropdown ״כניסות״/״תרומות״/״תוכן וגלריה״/״אחר״, הודעה; button ״שליחה״; success toast ״ההודעה נשלחה. נחזור אליכם בהקדם.״) · ״הצהרת נגישות״ · ״פרטיות ותנאי שימוש״ · 404 page: H1 ״העמוד לא נמצא״, line ״ייתכן שהקישור השתנה. חזרו לדף הבית או חפשו מקום קדוש.״, buttons ״לדף הבית״ / ״למקומות הקדושים״.

---

# 8. DONATIONS AND DONORS' CORNER

## 8.1 Donate page (/donate)
H1 ״תרומה למקומות הקדושים״. Intro line (exact): ״התרומה שלכם מממנת תחזוקת מקומות קדושים, ציוד וכיבוד למבקרים, והסעות מתואמות לקברי הצדיקים.״
Step flow in one page with a sticky summary card:
1. **סוג תרומה:** toggle ״חד־פעמית״ / ״הוראת קבע חודשית״.
2. **סכום:** pills ₪36 · ₪72 · ₪180 · ₪360 · ₪720 · ״סכום אחר״ (numeric input, min ₪10, validation message exact: ״סכום התרומה המינימלי הוא 10 ₪״).
3. **ייעוד:** dropdown ״היכן שצריך ביותר״ · ״קבר יוסף הצדיק״ · ״תחזוקת קברי צדיקים״ · ״הסעות למבקרים״ · ״כיבוד וציוד למתפללים״ · specific campaign/place when arriving from a place page (preselected, changeable).
4. **הקדשה:** radio ״ללא הקדשה״ / ״לעילוי נשמה״ / ״לרפואה שלמה״ / ״להצלחת״ / ״לזיווג הגון״ / ״לפרי בטן״ + free-text name field placeholder ״שם המוקדש/ת״ + checkbox ״לפרסם בפינת התורמים״.
5. **פרטי תורם:** שם פרטי, שם משפחה, מייל (receipt), טלפון נייד, תעודת זהות (optional, for tax receipt), כתובת (optional), checkbox ״תרומה אנונימית״ (hides name everywhere public), checkbox ״אשמח לקבל עדכונים על הפעילות״ (unchecked by default).
6. **תשלום:** embedded secure payment component from the connected clearing provider (Section 11.6). Button label dynamic: ״לתרומה מאובטחת של ₪{סכום}״ / monthly: ״להקמת הוראת קבע של ₪{סכום} בחודש״. Under button: ״התשלום מאובטח. פרטי הכרטיס אינם נשמרים באתר.״
Success page: H1 ״תודה רבה על השותפות״, line ״התרומה התקבלה. קבלה נשלחה לכתובת המייל שלכם.״, dedication recap card, buttons ״חזרה לדף הבית״ / ״לצפייה בפינת התורמים״. Failure state preserves all entered data with exact message ״התשלום לא הושלם. לא חויבתם. נסו שוב או פנו אלינו.״
Also: bank-transfer / Bit / phone donation info block (admin-editable), and a ״תרומה בטלפון״ line with the voice-line number.

## 8.2 Donors' corner (/donors)
H1 ״פינת התורמים״. Intro (exact): ״בזכות שותפים כמוכם המקומות הקדושים נשמרים, והמתפללים מגיעים בבטחה ובכבוד. תודה.״ Wall of dedication cards (only donors who opted to publish; anonymous shown as ״תורם בעילום שם״ when opted in without name): dedication text, place/campaign, month. Filter by place/campaign. CTA band to donate. Admin can feature, hide, or edit any card; nothing publishes without the donor's explicit checkbox.

---

# 9. USERS, PERSONAL AREA, NEWSLETTER, ALERTS

## 9.1 Auth
Login sheet (glass): tabs ״התחברות״ / ״הרשמה״. Methods: email+password, phone+SMS code, Google, Apple (enable each behind config; show only enabled methods — never show a dead button). Registration fields: שם פרטי, שם משפחה, מייל, טלפון נייד, סיסמה (strength meter), checkbox ״אני מאשר/ת את תנאי השימוש ומדיניות הפרטיות״ (required), checkbox ״אשמח לקבל עדכונים במייל״ (optional, unchecked). Exact errors in Hebrew per field. Password reset by email; account deletion in settings with confirmation sheet.
At launch, accounts serve interests, comments, likes, bookmarks, newsletter, and alerts — not ticket purchase. The account model must already support passenger identity (ID number, phone) for the future registration module, collected only when that module activates.

## 9.2 Personal area (/my)
Drawer/page with sections: ״המקומות שלי״ (followed places, add/remove) · ״העדכונים שלי״ (newsletter preferences: frequency, places, categories; alert channels email/SMS/WhatsApp/push where available) · ״התרומות שלי״ (history, receipts download, manage standing order) · ״התגובות שלי״ · ״שמורים״ (bookmarked articles) · ״הגדרות״ (profile, password, notifications, accessibility preferences, delete account). Every preference saves instantly with toast ״ההעדפות נשמרו״.

## 9.3 Newsletter & alerts (user-facing)
Preference model: scope (all entries / chosen places / news only / hilulot), frequency (immediate alert / daily digest / weekly digest), channels. One-click unsubscribe in every email, no login required, with a preference-center page (not a dead-end): ״הוסרתם מרשימת התפוצה. רוצים רק עדכוני כניסות?״ + re-subscribe options. Smart alert: when registration opens for a followed place, subscribers are notified immediately on their chosen channels — this flow is a core product promise and must be load-tested for simultaneous sending.

---

# 10. ADMIN / CRM — COMPLETE FROM DAY ONE

One admin portal at /admin, Hebrew RTL, same crystal design language in a denser operational layout. Role-based access; every action audit-logged. **Roles:** מנהל מערכת (all) · מנהל תוכן (content, media, comments) · מוקד טלפוני (passengers, registrations, messages) · רכז אוטובוס (own bus only) · נהג (own assignment only) · צופה דוחות (read-only reports). Two-factor for staff; session timeout; login throttling.

## 10.1 Dashboard
Cards: next entry countdown + registration status; pending comments; new subscribers (7d); donations (today/month, one-time vs standing); failed payments; open contact messages; content drafts awaiting approval. Quick actions: ״כתבה חדשה״ · ״עדכון קצר״ · ״הקפצת התראה״ · ״אירוע חדש״.

## 10.2 Content management
- **Places:** full CRUD; every field of Section 5.2 editable; slug, SEO title/description, hero + gallery with focal point, credit, alt text; access type toggle that automatically enforces the coordinated-only rules; region; coordinates (accessible only); hilula Hebrew date with auto next-occurrence; publish/draft; ordering; ״תוכן ראשוני״ flag until team approves.
- **Articles & updates:** Word-style rich-text editor (headings, bold/italic, lists, quotes, links with rel controls, inline image upload with caption+credit, embedded gallery, embedded place card, divider), cover image upload, excerpt, category, place tagging (multi), author, publish now / schedule / draft / pending approval, pin-to-home, urgent-strip toggle with expiry, SEO fields with live preview, slug, duplicate, archive, delete with undo. Every save keeps version history with restore.
- **Media library:** upload (drag-drop, multi), folders by place/year, search, credit + alt + caption required before publish, image compression + responsive sizes automatic, usage tracking (where each asset appears), replace-in-place.
- **Static pages & menus:** edit all static pages, header/footer menus, home section order and visibility, hero photo + headline selection.
- **Comments moderation:** queue with approve/hide/delete, user block, keyword filter list, report handling, bulk actions.

## 10.3 Alerts & campaigns (הקפצת התראה)
Composer: audience segments — ״כל המשתמשים״ · ״מנויי ניוזלטר״ · ״עוקבי מקום מסוים״ · ״תורמים״ · ״נוסעי אירוע״ · ״אורחים שביקשו עדכון״ (guest subscribers who left email/phone without an account) — combinable with place/category filters; channels: email, SMS, WhatsApp, push, on-site strip/banner; template picker (Section 11); schedule or send now; test-send to staff; delivery/open/click stats per campaign; automatic triggers: registration opened for a place → alert its followers; entry tomorrow → reminder to registrants; hilula in 7 days → followers. Every send respects per-user preferences and unsubscribes; suppression list enforced centrally.

## 10.4 Donations admin
Donation list with filters (date, campaign, place, one-time/standing, status), donor card (history, total, dedications, contact), standing-order management (pause/cancel/retry failed charge), refunds, receipt re-issue, donors'-corner moderation (feature/hide/edit), campaign management (goal, progress bar on public page when enabled), export to Excel/CSV for accounting, tax-receipt numbering sequence. **Payment settings screen** with all fields ready for the owner to connect the clearing API: provider selector, merchant/terminal ID, API key + secret (stored encrypted, masked, never shown in logs), webhook URL (displayed for provider configuration), success/failure return URLs, test/live mode toggle, currency, installment options, Bit/Apple Pay/Google Pay toggles per provider support. Until connected, the donate page runs in clearly-labeled test mode for staff only and public donation buttons route to the phone/bank details block — never a broken checkout.

## 10.5 Transport CRM (future module, built now, flag-off publicly)
- **Events/entries:** place, dates, assembly times, capacity, registration mode (external link / internal / phone), registration window, instructions, status lifecycle (draft → announced → registration open → closed → completed → recap published).
- **Departure points:** name, city, address, navigation link, contact person, assembly time offset, capacity.
- **Buses:** event, number/label, company, armored/regular, capacity, gender designation (men/women/mixed per event policy), departure point, coordinator, driver, route notes, live occupancy.
- **Passengers:** full name, ID number (encrypted at rest, masked in lists), phone, email, departure point, bus assignment, payment status, personal barcode/QR, check-in scans (boarding + site entry), waitlist position, notes, source (web/phone/coordinator). First registration is human-assisted per operational requirement: call-center staff create the passenger record; the system then sends confirmation + barcode by SMS/WhatsApp/email. Self-service registration is a flag for later.
- **Coordinators:** staff account scoped to assigned bus(es) only; mobile-first field screen: passenger list, QR scan with camera, manual check-in, no-show marking, incident note, offline queue with auto-sync, one-tap call/WhatsApp to passenger, occupancy counter. Nothing else in the system is visible to this role.
- **Drivers:** registry (name, phone, license details, company), assignment per bus/event, driver view with route, times, coordinator contact.
- **Operations:** auto-assignment of passengers to buses by departure point with load balancing, manual drag between buses, waitlist promotion with automatic notification, bulk SMS/WhatsApp/email to event/bus/departure-point segments, printable manifests, reports (occupancy by point, payments, actual attendance, no-shows), export.
- **Ticket sales (flag):** per-event price, seat purchase tied to passenger record, barcode ticket by email/WhatsApp, cancellation/refund policy fields, discount codes. Dormant until enabled.

## 10.6 Voice line (ימות המשיח) management
Admin screen for the phone line: number display, menu tree editor (welcome message, next-entry info, registration via operator callback request, registration-status check by ID+phone, donation by phone, leave a message, coordinator extensions during events), audio upload per node or text-to-speech text field, content pulled live from the same events data (next entry date/time/place spoken automatically), call log with caller ID matched to passenger/user records, callback queue for the call center. Integration credentials stored like payment secrets. If the telephony integration requires an external adapter, specify it in Plan Mode with exact API needs.

## 10.7 Users, settings, system
User management (search, roles, block, merge duplicates, export subscribers with consent status); email/SMS/WhatsApp sender settings (Section 11); SEO settings (default meta, sitemap, robots, Search Console verification field, analytics IDs); accessibility statement editor; feature flags screen (internal registration, ticket sales, voice line, comments, standing orders); audit log viewer; backup status; system health (failed jobs, email queue, webhook failures with retry).

---

# 11. EMAIL & MESSAGING SYSTEM

All transactional and campaign email is designed, branded (logo, gold/stone palette, RTL, mobile-first), and segmented by type. **Sender identity is configuration:** at first launch mail sends from the platform's sending name/address; the moment the domain is connected, every template switches to the site identity (from-name ״קבר יוסף הצדיק וקברי הצדיקים בארה״ק״, addresses such as info@ / updates@ / donations@ kever-yosef.org as configured) with SPF/DKIM/DMARC checklist in the admin. No template may hardcode a sender.

Templates (each editable in admin with variables, preview, and test-send):
1. Welcome + email verification. 2. Password reset. 3. Newsletter issue (article digest layout). 4. Entry-registration-open alert (place, date, CTA ״לפרטי הכניסה והרשמה״). 5. Entry reminder (day before; assembly point/time). 6. Registration confirmation with barcode (future module). 7. Registration change/cancellation notice. 8. Donation thank-you + receipt (PDF attached, dedication shown). 9. Standing-order created / charge failed / cancelled. 10. Donor update (campaign progress). 11. Contact-form auto-reply + staff notification. 12. Comment approved / reply notification. 13. Coordinator assignment (event, bus, manifest link). 14. Driver assignment. 15. Hilula reminder for place followers.
SMS/WhatsApp short versions of 4–7 and 13–14 with the same variables. Every marketing email: physical sender identification, one-click unsubscribe, preference-center link. Transactional mail never carries marketing content.

---

# 12. DATA MODEL (minimum; propose refinements in Plan Mode)

- **Place:** name, slug, figureLine, region, locality, accessType (public/coordinated), shortText, biographyShort, biographyLong (rich), figureTraits[], verses[], history (rich), hilulaHebrewDate, customs (rich), openingHours, coordinates (public only), heroMedia, gallery[], archiveItems[], seoTitle, seoDescription, status, seedFlag, sortOrder.
- **Article:** type (article/flash), title, slug, excerpt, body (rich), coverMedia, category, places[] (≥1), author, status (draft/pending/scheduled/published/archived), publishAt, pinned, urgentUntil, seo fields, viewCount, likeCount, commentCount, versionHistory[].
- **Event:** place, type (entry/hilula/event), hebrewDate, gregorianDate, assemblyTime, registrationMode (external/internal/phone), externalUrl, capacity, registeredCount, status, instructions (rich), departurePoints[], price (ticket flag), recapArticle, gallery[].
- **User:** names, email, phone, passwordHash/authProviders, role, followedPlaces[], preferences (scope/frequency/channels), consent records with timestamps, status.
- **GuestSubscriber:** email/phone, places[], scope, consent, unsubscribeToken.
- **Comment / Like / Bookmark:** user, article, body, status, reports[].
- **Donation:** donor (user or guest details), amount, type (one-time/standing), frequency, allocation (campaign/place/general), dedicationType, dedicationName, publishInDonorsCorner, anonymous, provider, providerTransactionId, status, receiptNumber, receiptPdf, idNumber (encrypted, optional).
- **Campaign:** title, place?, goal, raised (computed), active, publicProgress.
- **Passenger / Bus / DeparturePoint / CoordinatorAssignment / Driver / Scan:** per Section 10.5; ID numbers encrypted, barcodes unique per passenger-event.
- **CampaignSend (alerts):** audience definition, channels, template, scheduledAt, stats.
- **MediaAsset:** file, sizes, alt, caption, credit (required to publish), place?, year, type.
- **AuditLog:** actor, action, entity, before/after summary, timestamp, IP.
Relationships must enforce the tagging hierarchy (article/event/media → place → region) at the data layer, not by convention.

---

# 13. SEO, PERFORMANCE, ACCESSIBILITY, SECURITY

**SEO:** Clean URLs (/places/kever-yosef, /news/{slug}, /entries, /heritage, /donate, /donors). Unique Hebrew title/meta description per page (admin-editable with sensible generated defaults from place/article data). One strong page per place answering every search intent for that place (biography, history, hilula, practical info, FAQ block per place). Consistent primary navigation so search engines surface sitelinks (חדשות · כניסות קרובות · מקומות קדושים · מורשת · תרומות). Schema.org: Organization, Place/TouristAttraction per place, Event per entry/hilula, NewsArticle, FAQPage, BreadcrumbList. XML sitemap auto-generated, robots.txt, canonical URLs, Open Graph/Twitter cards with real photos, hreflang-ready structure. Server-side rendering or prerendering for all public pages — content must be indexable without JavaScript.
**Performance:** LCP < 2.5s on mid-range mobile, responsive images (WebP/AVIF + fallback), lazy loading below the fold, font subsetting for Hebrew, route-level code splitting, CDN caching for public pages with instant invalidation on publish.
**Accessibility:** Israeli standard ת״י 5568 AA: contrast, keyboard navigation with visible focus, skip link, semantic headings, alt text enforced, form labels + error announcements, touch targets ≥44px, text-resize and contrast controls in an accessibility menu (as an addition to, never a substitute for, accessible construction), reduced-motion support, accessibility statement page.
**Security & privacy:** HTTPS everywhere, security headers, XSS/CSRF protection, role-based least-privilege access, encrypted secrets and ID numbers, audit logging, staff 2FA, login throttling and lockout, automated backups with tested restore, consent-based mailing with suppression enforcement, account/data deletion on request, no card data ever stored or logged. Public pages must never expose passenger, donor-private, or staff data through any API response.

---

# 14. BUILD PHASES (after Plan approval)

1. **Foundation:** design system, chrome, auth, roles, media library, places + seed content, static pages, SEO shell.
2. **Public content:** home, places index/page, news/article, entries/event, heritage, gallery, search.
3. **Community:** comments, likes, bookmarks, personal area, newsletter + preference center, alerts engine + templates.
4. **Donations:** donate flow, donors' corner, payment settings + provider adapter (test mode until owner connects API), receipts, donation admin.
5. **CRM:** transport module complete behind flags, coordinator field screens, voice-line management, reports, audit.
6. **Hardening:** accessibility audit, performance budget, security review, Hebrew copy proofread of every screen, QA on real iPhone + Android + desktop, launch checklist (domain, email identity switch, Search Console, sitemap submission).

Each phase ends with a working, testable increment. No phase may ship placeholder text, dead buttons, or non-functional forms.

---

# 15. ATTACHMENTS I WILL PROVIDE SEPARATELY

- New site logo: horizontal lockup, square, symbol-only, transparent background (SVG/PNG), plus the association ׳דורשי יחוּדך׳ logo.
- Real photographs: Joseph's Tomb at night with worshippers (hero), additional entry photos for articles/gallery seed content, each with photographer credit.
- Clearing-provider API credentials — entered by me directly into the admin payment settings, never pasted into chat.
- Domain DNS access for kever-yosef.org and mailbox configuration at launch.

---

# 16. YOUR FIRST RESPONSE (PLAN MODE)

Reply with a plan only — **do not build yet**:
1. Confirmation of understanding in your own words (product, audience, supreme quality rule).
2. Proposed architecture: pages, components, data model refinements, role/permission matrix.
3. How you will implement: crystal-glass jelly design system, hero photo dissolve, RTL, SEO rendering, alerts at scale, payment adapter, voice-line integration, offline coordinator scanning.
4. Phased build order with what is testable at each phase.
5. Every open question, ambiguity, or platform limitation — numbered, so I can answer them one by one.
6. What you need from me before building.

We will discuss and refine this plan together. Building starts only when I explicitly approve the final plan.
