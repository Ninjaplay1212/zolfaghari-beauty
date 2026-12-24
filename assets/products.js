/* ==========================================================================
   Zolfaghari Beauty — Product Catalog & Store Constants
   Pure Vanilla JS (No Build Step, Direct GitHub Pages Ready)
   ========================================================================== */

window.ZB_STORE = {
  name: "فروشگاه آرایشی و بهداشتی ذوالفقاری",
  nameEn: "Zolfaghari Beauty",
  phone: "09133151783",
  phoneFa: "۰۹۱۳۳۱۵۱۷۸۳",
  telegramUrl: "https://t.me/ArayeshiBahdashtiZolfagharibot",
  telegramHandle: "@ArayeshiBahdashtiZolfagharibot",
  mapsUrl: "https://maps.app.goo.gl/qoG6r9DhmYbJDVuU6",
};

window.ZB_CATEGORIES = [
  { id: "hair-dryer", name: "سشوار", icon: "air", theme: "cat-pink", iconColor: "#8B4453" },
  { id: "trimmer", name: "ماشین اصلاح و موزر", icon: "content_cut", theme: "cat-cream", iconColor: "#795744" },
  { id: "shaver", name: "ریش‌تراش", icon: "electric_bolt", theme: "cat-lilac", iconColor: "#6A5177" },
  { id: "straightener", name: "اتو مو", icon: "auto_awesome", theme: "cat-pink", iconColor: "#8B4453" },
  { id: "makeup", name: "لوازم آرایشی", icon: "brush", theme: "cat-cream", iconColor: "#8B4453" },
  { id: "skincare", name: "مراقبت پوست و صورت", icon: "face_retouching_natural", theme: "cat-lilac", iconColor: "#6A5177" },
  { id: "haircare", name: "شامپو و مراقبت مو", icon: "water_drop", theme: "cat-pink", iconColor: "#8B4453" },
  { id: "perfume", name: "عطر و ادکلن", icon: "diamond", theme: "cat-cream", iconColor: "#795744" },
  { id: "hygiene", name: "محصولات بهداشتی", icon: "clean_hands", theme: "cat-lilac", iconColor: "#6A5177" },
  { id: "beauty-tools", name: "ابزارهای زیبایی", icon: "flare", theme: "cat-neutral", iconColor: "#8B4453" },
];

window.ZB_PRODUCTS = [
  {
    id: "promax-ionic-2400",
    name: "سشوار حرفه‌ای یونی ۲۴۰۰ وات رزگلد",
    brand: "پرومکس (Promax)",
    category: "hair-dryer",
    categoryLabel: "سشوار",
    price: 3150000,
    oldPrice: 3850000,
    discountPercent: 18,
    inStock: true,
    isNew: false,
    isBestseller: true,
    isSpecial: true,
    bgClass: "",
    fallbackIcon: "air",
    image: "assets/images/prod-hairdryer.jpg",
    gallery: [
      "assets/images/prod-hairdryer.jpg",
      "assets/images/promo-hair-tools.jpg",
      "assets/images/prod-hairdryer.jpg",
      "assets/images/promo-hair-tools.jpg",
    ],
    description:
      "مجهز به موتور AC سنگین با دوام بالا، فناوری تولید یون منفی برای جلوگیری از وز شدن مو، تنظیم ۳ حالت دما و ۲ سرعت باد به همراه دکمه باد سرد فوری و ۲ سری متمرکزکننده.",
    specs: [
      { label: "توان مصرفی", value: "۲۴۰۰ وات واقعی" },
      { label: "نوع موتور", value: "AC سالنی کم‌صدا" },
      { label: "فناوری", value: "تولید یون منفی ضد الکتریسیته" },
      { label: "طول سیم", value: "۲.۸ متر چرخشی" },
    ],
  },
  {
    id: "vitamin-c-serum-30",
    name: "سرم ویتامین سی روشن‌کننده و ضدلک ۳۰ میل",
    brand: "لوماینر (Luminaire)",
    category: "skincare",
    categoryLabel: "مراقبت پوست و صورت",
    price: 784000,
    oldPrice: 980000,
    discountPercent: 20,
    inStock: true,
    isNew: false,
    isBestseller: true,
    isSpecial: true,
    bgClass: "",
    fallbackIcon: "face_retouching_natural",
    image: "assets/images/prod-serum.jpg",
    gallery: [
      "assets/images/prod-serum.jpg",
      "assets/images/hero-beauty.jpg",
      "assets/images/prod-serum.jpg",
      "assets/images/hero-beauty.jpg",
    ],
    description:
      "فرمولاسیون سبک و زودجذب با ویتامین C پایدار ۱۵٪ و عصاره‌های گیاهی روشن‌کننده. مناسب برای کاهش لک‌های تیره، افزایش شفافیت پوست و محافظت آنتی‌اکسیدانی روزانه.",
    specs: [
      { label: "حجم محصول", value: "۳۰ میلی‌لیتر" },
      { label: "مناسب برای", value: "انواع پوست به‌ویژه کدر و لک‌دار" },
      { label: "ترکیب اصلی", value: "ویتامین C پایدار و اسید فرولیک" },
      { label: "زمان مصرف", value: "صبح و شب پیش از مرطوب‌کننده" },
    ],
  },
  {
    id: "rose-jasmine-edp-100",
    name: "ادوپرفیوم زنانه رز و یاس ۱۰۰ میل",
    brand: "اودو فلورال (Eau Floral)",
    category: "perfume",
    categoryLabel: "عطر و ادکلن",
    price: 2450000,
    oldPrice: null,
    discountPercent: 0,
    inStock: true,
    isNew: true,
    isBestseller: true,
    isSpecial: true,
    bgClass: "bg-lilac",
    fallbackIcon: "diamond",
    image: "assets/images/prod-perfume.jpg",
    gallery: [
      "assets/images/prod-perfume.jpg",
      "assets/images/hero-beauty.jpg",
      "assets/images/prod-perfume.jpg",
      "assets/images/hero-beauty.jpg",
    ],
    description:
      "رایحه‌ای لطیف، زنانه و ماندگار با ترکیب گل رز دمشقی، شکوفه یاس و نت پایانی گرم مشک سفید و وانیل ملایم. انتخابی ایده‌آل برای استفاده روزانه و مجالس.",
    specs: [
      { label: "حجم", value: "۱۰۰ میلی‌لیتر" },
      { label: "طبع رایحه", value: "ملایم و شیرین (گلی)" },
      { label: "ماندگاری", value: "بیش از ۸ ساعت" },
      { label: "غلظت", value: "Eau de Parfum" },
    ],
  },
  {
    id: "matte-lipstick-04",
    name: "رژ لب مخملی مات رزگلد شماره ۰۴",
    brand: "ولوت رز (Velvet Rose)",
    category: "makeup",
    categoryLabel: "لوازم آرایشی",
    price: 420000,
    oldPrice: null,
    discountPercent: 0,
    inStock: false,
    isNew: false,
    isBestseller: false,
    isSpecial: true,
    bgClass: "bg-gray",
    fallbackIcon: "brush",
    image: "assets/images/prod-lipstick.jpg",
    gallery: [
      "assets/images/prod-lipstick.jpg",
      "assets/images/hero-beauty.jpg",
      "assets/images/prod-lipstick.jpg",
      "assets/images/hero-beauty.jpg",
    ],
    description:
      "رژ لب جامد با بافت مخملی مات، پیگمنت بالا و پوشانندگی کامل بدون ایجاد خشکی یا ترک روی لب‌ها. رنگ‌بندی شماره ۰۴ صورتی کالباسی شیک.",
    specs: [
      { label: "پایان بافت", value: "مخملی مات (Velvet Matte)" },
      { label: "شماره رنگ", value: "۰۴ — صورتی کالباسی" },
      { label: "ماندگاری", value: "تا ۶ ساعت بدون پخش‌شدگی" },
      { label: "ویژگی", value: "حاوی ویتامین E نرم‌کننده" },
    ],
  },
  {
    id: "pro-cordless-trimmer",
    name: "ماشین اصلاح بی‌سیم خط‌زن حرفه‌ای",
    brand: "وی‌جی‌آر (VGR)",
    category: "trimmer",
    categoryLabel: "ماشین اصلاح و موزر",
    price: 2290000,
    oldPrice: null,
    discountPercent: 0,
    inStock: true,
    isNew: false,
    isBestseller: true,
    isSpecial: false,
    bgClass: "",
    fallbackIcon: "content_cut",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDUHC7Rry8qkzU1NgiX-5YRbqV9c6mTY-s81_k_hhYmuprAiU_CT8ceDSdfwoSebpHOlpw9zXizusP-G_8y4xvZAi4yQS9aWQVC1bBuTqs82z09KMKt_z3_eMxirXJ_48R_bP292bePqrwkTaTCWRAjDUAryIZ_toQHQO8AmI4MgeJCqVauXsVeeL90plgd_XHjVy3ZRlztVomX7ry4f9En4EFxEAAIAk13fR-IpQ3g11uNtMg",
    gallery: [
      "https://lh3.googleusercontent.com/aida/ALJJyrDUHC7Rry8qkzU1NgiX-5YRbqV9c6mTY-s81_k_hhYmuprAiU_CT8ceDSdfwoSebpHOlpw9zXizusP-G_8y4xvZAi4yQS9aWQVC1bBuTqs82z09KMKt_z3_eMxirXJ_48R_bP292bePqrwkTaTCWRAjDUAryIZ_toQHQO8AmI4MgeJCqVauXsVeeL90plgd_XHjVy3ZRlztVomX7ry4f9En4EFxEAAIAk13fR-IpQ3g11uNtMg",
      "assets/images/promo-hair-tools.jpg",
    ],
    description:
      "تیغه استیل ضدزنگ دقیق با قابلیت صفرزن، باتری لیتیومی با شارژدهی طولانی و بدنه ارگونومیک مناسب برای اصلاح روزانه و استفاده حرفه‌ای در سالن.",
    specs: [
      { label: "نوع تیغه", value: "استیل ضدزنگ خودتیزشونده" },
      { label: "زمان کارکرد", value: "۱۸۰ دقیقه مداوم" },
      { label: "درگاه شارژ", value: "USB Type-C سریع" },
      { label: "اقلام همراه", value: "۴ شانه اصلاح و برس تمیزکننده" },
    ],
  },
  {
    id: "keratin-shampoo-500",
    name: "شامپو ترمیم‌کننده بدون سولفات ۵۰۰ میل",
    brand: "کراستاس (KeraCare)",
    category: "haircare",
    categoryLabel: "شامپو و مراقبت مو",
    price: 640000,
    oldPrice: null,
    discountPercent: 0,
    inStock: true,
    isNew: true,
    isBestseller: true,
    isSpecial: false,
    bgClass: "bg-lilac",
    fallbackIcon: "water_drop",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrA5VIToy-AWi8B2NqqTsNcjBj5vQAB7-clN_adybO6t7BGzErkVaPPHuNfWmG4nwWfqJpx4pyjIFq3BVsYTieWie5kR52rFCNGmlQy7w2zNvxfGg-j_vqdr72i5qLSIMZc-OYtBRraIGLRzKih4gVpemPfNqYBvOGc6DnKPNMqIpZAOCDRigejAyzpZuVJPDonHRIDx0Al-1NUKpT4HeQQYhzQ8VIFEeMsJG46k3N_bqL8RcVpa",
    gallery: [
      "https://lh3.googleusercontent.com/aida/ALJJyrA5VIToy-AWi8B2NqqTsNcjBj5vQAB7-clN_adybO6t7BGzErkVaPPHuNfWmG4nwWfqJpx4pyjIFq3BVsYTieWie5kR52rFCNGmlQy7w2zNvxfGg-j_vqdr72i5qLSIMZc-OYtBRraIGLRzKih4gVpemPfNqYBvOGc6DnKPNMqIpZAOCDRigejAyzpZuVJPDonHRIDx0Al-1NUKpT4HeQQYhzQ8VIFEeMsJG46k3N_bqL8RcVpa",
      "assets/images/hero-beauty.jpg",
    ],
    description:
      "شامپو فاقد سولفات و پارابن غنی‌شده با کراتین هیدرولیزشده و روغن آرگان. گزینه عالی برای موهای رنگ‌شده، کراتینه‌شده و آسیب‌دیده.",
    specs: [
      { label: "حجم", value: "۵۰۰ میلی‌لیتر" },
      { label: "فاقد", value: "سولفات، نمک و پارابن" },
      { label: "مناسب برای", value: "موهای کراتینه و رنگ‌شده" },
      { label: "ترکیب موثر", value: "کراتین گیاهی و روغن آرگان" },
    ],
  },
  {
    id: "powder-pink-lipstick",
    name: "رژ لب بادوام مخملی صورتی پودری",
    brand: "ولوت رز (Velvet Rose)",
    category: "makeup",
    categoryLabel: "لوازم آرایشی",
    price: 450000,
    oldPrice: null,
    discountPercent: 0,
    inStock: true,
    isNew: false,
    isBestseller: true,
    isSpecial: false,
    bgClass: "",
    fallbackIcon: "brush",
    image: "assets/images/prod-lipstick.jpg",
    gallery: [
      "assets/images/prod-lipstick.jpg",
      "assets/images/hero-beauty.jpg",
    ],
    description:
      "بافت نرم و سبک با پوشش یکدست از اولین حرکت روی لب. حاوی ترکیبات آبرسان برای جلوگیری از پوسته‌شدن لب‌ها در طول روز.",
    specs: [
      { label: "بافت", value: "نرم و مخملی بادوام" },
      { label: "رنگ", value: "صورتی پودری نچرال" },
      { label: "وزن خالص", value: "۳.۸ گرم" },
      { label: "نوع محفظه", value: "مغناطیسی رزگلد" },
    ],
  },
  {
    id: "hyaluronic-serum-30",
    name: "سرم آبرسان عمیق هیالورونیک اسید",
    brand: "لوماینر (Luminaire)",
    category: "skincare",
    categoryLabel: "مراقبت پوست و صورت",
    price: 890000,
    oldPrice: 1050000,
    discountPercent: 15,
    inStock: true,
    isNew: true,
    isBestseller: true,
    isSpecial: false,
    bgClass: "bg-pink",
    fallbackIcon: "face_retouching_natural",
    image: "assets/images/prod-serum.jpg",
    gallery: [
      "assets/images/prod-serum.jpg",
      "assets/images/hero-beauty.jpg",
    ],
    description:
      "حاوی هیالورونیک اسید چندمولکولی و پنتنول (ویتامین B5) برای آبرسانی لایه‌های عمیق پوست، رفع کدری و ایجاد لطافت فوری.",
    specs: [
      { label: "حجم", value: "۳۰ میلی‌لیتر" },
      { label: "نوع پوست", value: "خشک، مختلط و حساس" },
      { label: "ترکیب کلیدی", value: "هیالورونیک اسید + B5" },
      { label: "جذب", value: "فوق‌العاده سبک بدون چربی" },
    ],
  },
  {
    id: "ceramic-hair-straightener",
    name: "اتو مو سرامیکی کراتین رزگلد دیجیتال",
    brand: "پرومکس (Promax)",
    category: "straightener",
    categoryLabel: "اتو مو",
    price: 2680000,
    oldPrice: 3150000,
    discountPercent: 15,
    inStock: true,
    isNew: true,
    isBestseller: false,
    isSpecial: true,
    bgClass: "",
    fallbackIcon: "auto_awesome",
    image: "assets/images/promo-hair-tools.jpg",
    gallery: [
      "assets/images/promo-hair-tools.jpg",
      "assets/images/prod-hairdryer.jpg",
    ],
    description:
      "صفحات سرامیکی معلق با پوشش تورمالین جهت توزیع یکنواخت حرارت و جلوگیری از آسیب حرارتی به ساقه مو. مناسب برای صاف کردن روزانه و کراتینه.",
    specs: [
      { label: "بازه دما", value: "۱۴۰ تا ۲۳۰ درجه سانتی‌گراد" },
      { label: "جنس صفحات", value: "سرامیک تورمالین ضد وز" },
      { label: "زمان گرم‌شدن", value: "۳۰ ثانیه" },
      { label: "خاموشی خودکار", value: "پس از ۶۰ دقیقه" },
    ],
  },
  {
    id: "foil-shaver-gold",
    name: "ریش‌تراش فویلی شارژی ضدآب روزانه",
    brand: "وی‌جی‌آر (VGR)",
    category: "shaver",
    categoryLabel: "ریش‌تراش",
    price: 1850000,
    oldPrice: null,
    discountPercent: 0,
    inStock: true,
    isNew: false,
    isBestseller: false,
    isSpecial: false,
    bgClass: "bg-lilac",
    fallbackIcon: "electric_bolt",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDUHC7Rry8qkzU1NgiX-5YRbqV9c6mTY-s81_k_hhYmuprAiU_CT8ceDSdfwoSebpHOlpw9zXizusP-G_8y4xvZAi4yQS9aWQVC1bBuTqs82z09KMKt_z3_eMxirXJ_48R_bP292bePqrwkTaTCWRAjDUAryIZ_toQHQO8AmI4MgeJCqVauXsVeeL90plgd_XHjVy3ZRlztVomX7ry4f9En4EFxEAAIAk13fR-IpQ3g11uNtMg",
    gallery: [
      "assets/images/promo-hair-tools.jpg",
    ],
    description:
      "ریش‌تراش دقیق با دو فویل انعطاف‌پذیر سازگار با پوست‌های حساس، مناسب اصلاح خشک و مرطوب با قابلیت شست‌وشوی کامل سری.",
    specs: [
      { label: "مقاومت در برابر آب", value: "IPX6 قابل شست‌وشو" },
      { label: "نمایشگر", value: "درصد دقیق شارژ باتری" },
      { label: "زمان شارژدهی", value: "۹۰ دقیقه اصلاح" },
      { label: "مناسب پوست", value: "حساس و معمولی" },
    ],
  },
  {
    id: "hydrating-care-set",
    name: "ست مراقبت و آبرسان روزانه پوست",
    brand: "لوماینر (Luminaire)",
    category: "hygiene",
    categoryLabel: "محصولات بهداشتی",
    price: 1390000,
    oldPrice: 1650000,
    discountPercent: 16,
    inStock: true,
    isNew: true,
    isBestseller: false,
    isSpecial: true,
    bgClass: "bg-pink",
    fallbackIcon: "clean_hands",
    image: "assets/images/hero-beauty.jpg",
    gallery: [
      "assets/images/hero-beauty.jpg",
      "assets/images/prod-serum.jpg",
    ],
    description:
      "پکیج کامل مراقبت روزانه شامل سرم ویتامین سی و کرم مرطوب‌کننده مغذی با بسته‌بندی شیک مناسب هدیه و روتین روزمره پوست.",
    specs: [
      { label: "تعداد اقلام", value: "۳ عدد (سرم، کرم و بالم)" },
      { label: "مناسب برای", value: "انواع پوست" },
      { label: "کاربرد", value: "آبرسانی، روشن‌کنندگی و تغذیه" },
      { label: "بسته‌بندی", value: "جعبه هدیه لوکس" },
    ],
  },
  {
    id: "salon-styling-duo",
    name: "پک ابزارهای برقی زیبایی سالنی",
    brand: "پرومکس (Promax)",
    category: "beauty-tools",
    categoryLabel: "ابزارهای زیبایی",
    price: 5490000,
    oldPrice: 6450000,
    discountPercent: 15,
    inStock: true,
    isNew: true,
    isBestseller: false,
    isSpecial: true,
    bgClass: "",
    fallbackIcon: "flare",
    image: "assets/images/promo-hair-tools.jpg",
    gallery: [
      "assets/images/promo-hair-tools.jpg",
      "assets/images/prod-hairdryer.jpg",
    ],
    description:
      "مجموعه کامل سشوار یونی ۲۴۰۰ وات و اتو مو سرامیکی دیجیتال با طراحی هماهنگ رزگلد، همراه با گارانتی اصالت فروشگاه ذوالفقاری.",
    specs: [
      { label: "اقلام پک", value: "سشوار یونی + اتو مو سرامیکی" },
      { label: "رنگ‌بندی", value: "رزگلد مات لوکس" },
      { label: "کاربرد", value: "خانگی و سالن‌های زیبایی" },
      { label: "ضمانت", value: "تضمین اصالت کالا" },
    ],
  },
];

/* Utilities */
window.ZB_UTIL = {
  toFaDigits(value) {
    const fa = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
    return String(value).replace(/\d/g, (d) => fa[Number(d)]);
  },
  formatPrice(num) {
    const formatted = Number(num).toLocaleString("en-US");
    return `${window.ZB_UTIL.toFaDigits(formatted)} تومان`;
  },
  formatPriceBare(num) {
    const formatted = Number(num).toLocaleString("en-US");
    return window.ZB_UTIL.toFaDigits(formatted);
  },
  buildOrderMessage(product, qty = 1) {
    const total = product.price * qty;
    return [
      "سلام! مایل به ثبت سفارش از فروشگاه آرایشی و بهداشتی ذوالفقاری هستم:",
      `محصول: ${product.name}`,
      `برند: ${product.brand}`,
      `تعداد: ${window.ZB_UTIL.toFaDigits(qty)} عدد`,
      `مبلغ تقریبی: ${window.ZB_UTIL.formatPrice(total)}`,
      `کد محصول: ${product.id}`,
    ].join("\n");
  },
  escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  },
};
