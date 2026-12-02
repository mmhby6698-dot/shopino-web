/* Add a new demo by appending one object to `demos` and dropping
   images/portfolio-{id}.webp + .jpg (about 960×600) into /images. */

export const categories = [
  { id: "all", fa: "همه", en: "All" },
  { id: "shop", fa: "فروشگاهی", en: "Stores" },
  { id: "service", fa: "خدماتی", en: "Services" },
  { id: "brand", fa: "برند / لوکس", en: "Brand / luxury" },
  { id: "education", fa: "آموزشی", en: "Education" },
  { id: "industry", fa: "صنعتی / B2B", en: "Industrial / B2B" },
  { id: "identity", fa: "هویت بصری / لوگو", en: "Brand identity / logo" },
  { id: "redesign", fa: "بازطراحی", en: "Redesign" }
];

export const demos = [
  {
    id: "tarkband",
    category: "service",
    url: "https://mmhby6698-dot.github.io/tarkband-demo/",
    thumb: "portfolio-tarkband",
    title: { fa: "ترک‌بند؛ تعمیر و کرایهٔ دوچرخه، یزد", en: "Tarkband bicycle repair and rental, Yazd" },
    blurb: { fa: "عیب‌یاب تعمیر با برآورد هزینه و ساعت تحویل، و رزرو کرایه با موجودی هر روز شمسی.", en: "A repair estimator with cost and ready time, plus rentals with per-day stock on Shamsi dates." },
    alt: { fa: "پیش‌نمایش سایت تعمیر و کرایهٔ دوچرخه ترک‌بند", en: "Preview of the Tarkband bicycle repair and rental site" }
  },
  {
    id: "derang",
    category: "service",
    url: "https://mmhby6698-dot.github.io/derang-demo/",
    thumb: "portfolio-derang",
    title: { fa: "درنگ؛ استودیو یوگا و پیلاتس، رشت", en: "Derang yoga and Pilates studio, Rasht" },
    blurb: { fa: "تنفس‌سنج زنده، برنامهٔ هفتگی با تاریخ شمسی و ظرفیت هر کلاس، و محاسبهٔ خودکار به‌صرفه‌ترین بسته.", en: "A live breathing pacer, a weekly timetable with Shamsi dates and live seat counts, and automatic best-package pricing." },
    alt: { fa: "پیش‌نمایش سایت استودیو یوگا و پیلاتس درنگ", en: "Preview of the Derang yoga and Pilates studio" }
  },
  {
    id: "seyghal",
    category: "service",
    url: "https://mmhby6698-dot.github.io/seyghal-demo/",
    thumb: "portfolio-seyghal",
    title: { fa: "صیقل؛ استودیو دیتیلینگ خودرو، مشهد", en: "Seyghal car detailing studio, Mashhad" },
    blurb: { fa: "تابلوی قیمت بر اساس اندازهٔ ماشین، نوبت ساعتی دو جایگاه با تقویم شمسی و ورود پلاک.", en: "A price board by car size, hourly two-bay booking with Shamsi dates, and plate entry." },
    alt: { fa: "پیش‌نمایش سایت دیتیلینگ خودرو صیقل", en: "Preview of the Seyghal car detailing site" }
  },
  {
    id: "horoofchin",
    category: "service",
    url: "https://mmhby6698-dot.github.io/horoofchin-demo/",
    thumb: "portfolio-horoofchin",
    title: { fa: "حروف‌چین؛ چاپخانه و سفارش آنلاین چاپ، تهران", en: "Horoofchin print shop and online print orders, Tehran" },
    blurb: { fa: "ماشین‌حساب قیمت چاپ با تاریخ تحویل شمسی و بررسی کیفیت فایل با حاشیهٔ برش.", en: "A print price calculator with Shamsi delivery dates and a file-resolution check with bleed." },
    alt: { fa: "پیش‌نمایش سایت چاپخانهٔ حروف‌چین", en: "Preview of the Horoofchin print shop site" }
  },
  {
    id: "pihsooz",
    category: "shop",
    url: "https://mmhby6698-dot.github.io/pihsooz-demo/",
    thumb: "portfolio-pihsooz",
    title: { fa: "پیه‌سوز؛ صابون و شمع دست‌ساز، کاشان", en: "Pihsooz handmade soap and candles, Kashan" },
    blurb: { fa: "قفسهٔ عمل‌آوری صابون با تاریخ شمسی، پیش‌خرید از هر بچ و حساب ساعت سوختن شمع.", en: "A soap curing shelf with Shamsi dates, pre-orders from each batch, and a candle burn-time calculator." },
    alt: { fa: "پیش‌نمایش سایت صابون و شمع پیه‌سوز", en: "Preview of the Pihsooz soap and candle site" }
  },
  {
    id: "shabbo",
    category: "shop",
    url: "https://mmhby6698-dot.github.io/shabbo-demo/",
    thumb: "portfolio-shabbo",
    title: { fa: "شب‌بو؛ گل‌فروشی و دسته‌گل‌سازی، تهران", en: "Shabbo florist and bouquet builder, Tehran" },
    blurb: { fa: "دسته‌گل‌ساز با شمارش شاخه، پیش‌نمایش زنده، کاغذ کادو و بازهٔ تحویل شمسی.", en: "A bouquet builder with stem counts, a live preview, wrap paper, and Shamsi delivery slots." },
    alt: { fa: "پیش‌نمایش سایت گل‌فروشی شب‌بو", en: "Preview of the Shabbo florist site" }
  },
  {
    id: "laab",
    category: "brand",
    url: "https://mmhby6698-dot.github.io/laab-demo/",
    thumb: "portfolio-laab",
    title: { fa: "لعاب؛ کارگاه سفال و سرامیک، لالجین", en: "Laab pottery and ceramics workshop, Lalejin" },
    blurb: { fa: "لعاب‌ساز با پیش‌نمایش زنده، قطعه‌های یکتا و رزرو کلاس چرخ با جای خالی.", en: "A glaze builder with a live preview, one-of-a-kind pieces, and wheel-class booking with open seats." },
    alt: { fa: "پیش‌نمایش سایت کارگاه سفال لعاب", en: "Preview of the Laab pottery workshop" }
  },
  {
    id: "kafgir",
    category: "service",
    url: "https://mmhby6698-dot.github.io/kafgir-demo/",
    thumb: "portfolio-kafgir",
    title: { fa: "کفگیر؛ غذای خانگی هفتگی، اصفهان", en: "Kafgir weekly home-cooked meals, Isfahan" },
    blurb: { fa: "منوی هفته با تاریخ شمسی، ظرفیت هر روز و شمارش معکوس تا مهلت سفارش.", en: "A weekly menu with Shamsi dates, daily capacity, and a countdown to the order cutoff." },
    alt: { fa: "پیش‌نمایش سایت غذای خانگی کفگیر", en: "Preview of the Kafgir home-cooked food site" }
  },
  {
    id: "marze",
    category: "shop",
    url: "https://mmhby6698-dot.github.io/marze-demo/",
    thumb: "portfolio-marze",
    title: { fa: "مرزه؛ عطاری و دمنوش‌ساز، شیراز", en: "Marze herbal shop and blend builder, Shiraz" },
    blurb: { fa: "دمنوش‌ساز با برچسب زنده، فیلتر طبع و تقویم برداشت شمسی.", en: "A herbal-blend builder with a live label, a warm/cool filter, and a Shamsi harvest calendar." },
    alt: { fa: "پیش‌نمایش سایت عطاری مرزه", en: "Preview of the Marze herbal shop" }
  },
  {
    id: "mohrechin",
    category: "brand",
    url: "https://mmhby6698-dot.github.io/mohre-chin-demo/",
    thumb: "portfolio-mohrechin",
    title: { fa: "مهره‌چین؛ کارگاه جواهر نقره و فیروزه", en: "Mehrchin silver and turquoise jewelry workshop" },
    blurb: { fa: "ماشین‌حساب سایز انگشتر و سبد سفارش واتساپ؛ کارگاه تیره و دست‌ساز.", en: "A ring-size calculator and a WhatsApp order bag; a dark handmade workshop." },
    alt: { fa: "پیش‌نمایش سایت کارگاه جواهر مهره‌چین", en: "Preview of the Mehrchin jewelry workshop" }
  },
  {
    id: "damchay",
    category: "shop",
    url: "https://mmhby6698-dot.github.io/dam-chay-demo/",
    thumb: "portfolio-damchay",
    title: { fa: "دم‌چای؛ شیرینی خانگی و چای، کرمانشاه", en: "Dam-Chay home bakery and tea in Kermanshah" },
    blurb: { fa: "برنامهٔ پخت هفته، تقویم شمسی تحویل و شمارندهٔ راست‌به‌چپ.", en: "A weekly bake schedule, a Shamsi delivery calendar, and an RTL quantity stepper." },
    alt: { fa: "پیش‌نمایش سایت شیرینی و چای دم‌چای", en: "Preview of the Dam-Chay bakery and tea shop" }
  },
  {
    id: "sayeroshan",
    category: "brand",
    url: "https://mmhby6698-dot.github.io/saye-roshan-demo/",
    thumb: "portfolio-sayeroshan",
    title: { fa: "سایه‌روشن؛ بوتیک مانتو و پالتو", en: "Saye-Roshan coat and manteau boutique" },
    blurb: { fa: "لوک‌بوک بدون چهره؛ جدول سایز، پیشنهاد سایز و سفارش واتساپ.", en: "A lookbook with no faces; a size chart, a size finder, and WhatsApp ordering." },
    alt: { fa: "پیش‌نمایش سایت بوتیک سایه‌روشن", en: "Preview of the Saye-Roshan boutique" }
  },

  {
    id: "kooche",
    category: "brand",
    url: "https://mmhby6698-dot.github.io/kooche-streetwear-demo/",
    thumb: "portfolio-kooche",
    title: { fa: "کوچه؛ برند کتانی خیابانی", en: "Kooche streetwear sneakers" },
    blurb: { fa: "برند کتانی خیابانی با فضای ادیتوریال.", en: "Streetwear sneakers with an editorial look." },
    alt: { fa: "پیش‌نمایش برند خیابانی کوچه", en: "Preview of the Kooche streetwear brand" }
  },
  {
    id: "toranj",
    category: "brand",
    url: "https://mmhby6698-dot.github.io/toranj-carpet-demo/",
    thumb: "portfolio-toranj",
    title: { fa: "گالری فرش دستباف ترنج", en: "Toranj handmade carpet gallery" },
    blurb: { fa: "گالری فرش دستباف با فضای لوکس.", en: "A luxury handmade carpet gallery." },
    alt: { fa: "پیش‌نمایش گالری فرش ترنج", en: "Preview of the Toranj carpet gallery" }
  },
  {
    id: "kidkade",
    category: "education",
    url: "https://mmhby6698-dot.github.io/kidkade-academy-demo/",
    thumb: "portfolio-kidkade",
    title: { fa: "کدکده؛ آکادمی کدنویسی کودکان", en: "Kidkade kids' coding academy" },
    blurb: { fa: "آکادمی کدنویسی کودکان با فضای تعاملی.", en: "A playful kids' coding academy." },
    alt: { fa: "پیش‌نمایش آکادمی کدنویسی کودکان کدکده", en: "Preview of the Kidkade coding academy" }
  },
  {
    id: "roaste",
    category: "shop",
    url: "https://roaste-demo-68bf.netlify.app",
    thumb: "portfolio-roaste",
    title: { fa: "فروشگاه قهوه ROASTÉ", en: "ROASTÉ coffee shop store" },
    blurb: { fa: "فروشگاه قهوه فارسی؛ پرداخت نمایشی است.", en: "A Persian coffee store; payments are simulated." },
    alt: { fa: "پیش‌نمایش فروشگاه قهوه ROASTÉ", en: "Preview of the ROASTÉ coffee shop" }
  },
  {
    id: "labkhand",
    category: "service",
    url: "https://labkhand-dental-demo.netlify.app",
    thumb: "portfolio-labkhand",
    title: { fa: "کلینیک دندانپزشکی لبخند", en: "Labkhand dental clinic" },
    blurb: { fa: "لندینگ مطب با نوبت نمایشی.", en: "A clinic landing page with demo booking." },
    alt: { fa: "پیش‌نمایش کلینیک دندانپزشکی لبخند", en: "Preview of the Labkhand dental clinic" }
  },
  {
    id: "rose",
    category: "service",
    url: "https://rose-salon-demo.netlify.app",
    thumb: "portfolio-rose",
    title: { fa: "سالن زیبایی رز", en: "Rose beauty salon" },
    blurb: { fa: "سایت سالن زیبایی با نوبت آنلاین نمایشی.", en: "A salon site with demo online booking." },
    alt: { fa: "پیش‌نمایش سالن زیبایی رز", en: "Preview of the Rose beauty salon" }
  },
  {
    id: "roaste-en",
    category: "shop",
    url: "https://acme-coffee-en-demo-9e10.netlify.app",
    thumb: "portfolio-roaste-en",
    lang: "en",
    title: { fa: "نسخه انگلیسی فروشگاه", en: "English store version" },
    blurb: { fa: "نسخه انگلیسی با چیدمان LTR.", en: "An English, LTR store layout." },
    alt: { fa: "پیش‌نمایش نسخه انگلیسی فروشگاه قهوه", en: "Preview of the English ROASTÉ store demo" }
  },
  {
    id: "avaye",
    category: "brand",
    url: "https://mmhby6698-dot.github.io/avaye-khamoush-demo/",
    thumb: "portfolio-avaye",
    title: { fa: "آوای خاموش؛ کارگاه ساز سنتی", en: "Avaye Khamoush traditional instrument workshop" },
    blurb: { fa: "سیم‌ها را لمس کن و صدای ساز را بشنو؛ تجربه‌ی صوتی تعاملی.", en: "Touch the strings and hear the instrument; an interactive sound experience." },
    alt: { fa: "پیش‌نمایش سایت کارگاه ساز سنتی آوای خاموش", en: "Preview of the Avaye Khamoush instrument workshop" }
  },
  {
    id: "zistboom",
    category: "industry",
    url: "https://mmhby6698-dot.github.io/zistboom-demo/",
    thumb: "portfolio-zistboom",
    title: { fa: "زیست‌بوم؛ گلخانه هوشمند", en: "Zistboom smart greenhouse" },
    blurb: { fa: "رشد گیاه با اسکرول و اتاق کنترل اقلیم تعاملی.", en: "A scroll-grown plant and an interactive climate control room." },
    alt: { fa: "پیش‌نمایش سایت گلخانه هوشمند زیست‌بوم", en: "Preview of the Zistboom smart greenhouse" }
  },
  {
    id: "pulse",
    category: "industry",
    url: "https://mmhby6698-dot.github.io/pulse-solar-demo/",
    thumb: "portfolio-pulse",
    title: { fa: "پالس؛ انرژی خورشیدی", en: "Pulse solar energy" },
    blurb: { fa: "شبیه‌ساز تولید برق و محاسبه‌گر بازگشت سرمایه.", en: "A power-output simulator and a payback calculator." },
    alt: { fa: "پیش‌نمایش سایت انرژی خورشیدی پالس", en: "Preview of the Pulse solar energy site" }
    },
  {
    id: "madan",
    category: "industry",
    url: "https://mmhby6698-dot.github.io/madan-negar-demo/",
    thumb: "portfolio-madan",
    title: { fa: "معدن‌نگار؛ سنگ تزئینی", en: "Madan-Negar decorative stone" },
    blurb: { fa: "استودیوی اسلب: سنگ، پرداخت و بوک‌مچ را روی دیوار و نما ببین.", en: "A slab studio: preview stone, finish and book-match on walls and facades." },
    alt: { fa: "پیش‌نمایش سایت شرکت سنگ تزئینی معدن‌نگار", en: "Preview of the Madan-Negar decorative stone site" }
  },
  {
    id: "koochrah",
    category: "service",
    url: "https://mmhby6698-dot.github.io/kooch-rah-demo/",
    thumb: "portfolio-koochrah",
    title: { fa: "کوچ‌راه؛ سفر عشایری", en: "Kooch-Rah nomadic journeys" },
    blurb: { fa: "فصل‌ها با اسکرول عوض می‌شوند و مسیر کوچ روی نقشه زنده است.", en: "Seasons change on scroll and the migration route comes alive on a map." },
    alt: { fa: "پیش‌نمایش سایت سفرهای عشایری کوچ‌راه", en: "Preview of the Kooch-Rah nomadic travel site" }
  },
  {
    id: "khatsanj",
    category: "industry",
    url: "https://mmhby6698-dot.github.io/khat-sanj-demo/",
    thumb: "portfolio-khatsanj",
    title: { fa: "خط‌سنج؛ سازه و سوله", en: "Khat-Sanj industrial structures" },
    blurb: { fa: "سوله را سه‌بعدی بکش؛ ابعاد، لایه‌ها و ساخت مرحله‌ای.", en: "Configure a steel shed in 3D: dimensions, layers and step-by-step build." },
    alt: { fa: "پیش‌نمایش سایت شرکت سازه‌ی فلزی خط‌سنج", en: "Preview of the Khat-Sanj steel structures site" }
  },
  {
    id: "brand-tarzar",
    category: "identity",
    url: "./brand/tarzar/",
    internal: true,
    thumb: "portfolio-brand-tarzar",
    title: { fa: "تارزر؛ هویت بصری زعفران (نمونه مفهومی)", en: "Tarzar saffron brand identity (concept sample)" },
    blurb: { fa: "لوگو، پالت، فونت، بسته‌بندی و تابلو برای فروشگاه فرضی زعفران.", en: "Logo, palette, type, packaging and signage for a fictional saffron shop." },
    alt: { fa: "پیش‌نمایش هویت بصری تارزر: کارت ویزیت و لوگو", en: "Preview of the Tarzar identity: business cards and logo" }
  },
  {
    id: "brand-shekarlab",
    category: "identity",
    url: "./brand/shekarlab/",
    internal: true,
    thumb: "portfolio-brand-shekarlab",
    title: { fa: "شکرلب؛ هویت بصری شیرینی‌فروشی (نمونه مفهومی)", en: "Shekarlab patisserie identity (concept sample)" },
    blurb: { fa: "نشان «ش» با سه نقطه‌ی رنگی، جعبه‌ی شیرینی و نمای مغازه.", en: "A Persian sheen monogram with three colour dots, a pastry box and a storefront." },
    alt: { fa: "پیش‌نمایش هویت بصری شکرلب: جعبه و کیسه‌ی شیرینی", en: "Preview of the Shekarlab identity: pastry box and bag" }
  },
  {
    id: "brand-radpa",
    category: "identity",
    url: "./brand/radpa/",
    internal: true,
    thumb: "portfolio-brand-radpa",
    title: { fa: "ردپا؛ هویت بصری اپ رهگیری (نمونه مفهومی)", en: "Radpa parcel-tracking app identity (concept sample)" },
    blurb: { fa: "نماد «ر» و موقعیت، آیکن اپ، برچسب بسته و اینستاگرام.", en: "A reh-letter and location mark, app icon, parcel label and Instagram." },
    alt: { fa: "پیش‌نمایش هویت بصری ردپا: کارت ویزیت بنفش", en: "Preview of the Radpa identity: violet business cards" }
  },
  {
    id: "redesign-rasta",
    category: "redesign",
    url: "./redesign/rasta/",
    internal: true,
    thumb: "portfolio-redesign-rasta",
    title: { fa: "بازطراحی سایت حسابداری؛ قبل و بعد (نمونه مفهومی)", en: "Accounting site redesign: before and after (concept sample)" },
    blurb: { fa: "یک سایت قدیمیِ فرضی در برابر نسخه‌ی مدرن و موبایل‌پسند.", en: "A fictional dated site next to a modern, mobile-friendly rebuild." },
    alt: { fa: "مقایسه‌ی سایت قدیمی و بازطراحی‌شده‌ی حسابداری", en: "Side-by-side of the old and redesigned accounting site" }
  }
];
