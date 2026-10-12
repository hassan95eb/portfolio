import type { Project, ProjectImage } from "@/lib/cms/types";
import type { Lang } from "@/lib/i18n/config";

const image = (name: string, alt: string, caption: string): ProjectImage => ({
  src: `/projects/nafasland-admin/${name}.webp`, alt, caption, width: 1353, height: 929,
});

export function nafaslandAdmin(lang: Lang): Project {
  const fa = lang === "fa";
  const screenshots = fa ? [
    image("analytics", "صفحه تحلیل سفارش‌های پنل نفس‌لند با فیلترها و شاخص‌های فروش", "تحلیل سفارش‌ها، پیشرفت فروش ماه و فیلترهای مشترک. اطلاعات حساب و ارقام تجاری پوشانده شده‌اند."),
    image("kpis", "تجزیه فروش و تحلیل ABC محصولات در پنل نفس‌لند", "تجزیه فروش و دسته‌بندی ABC محصولات بر پایه سهم درآمد؛ ارقام واقعی فروشگاه پوشانده شده‌اند."),
    image("dashboard", "داشبورد فارسی و راست‌به‌چپ پنل مدیریت نفس‌لند", "نمای کلی فروشگاه، وضعیت درخواست‌ها و دسترسی سریع به عملیات روزانه."),
    image("products", "فهرست محصولات نفس‌لند با جست‌وجو و وضعیت موجودی و محتوا", "کاتالوگ محصولات با جست‌وجو، قیمت، وضعیت تأیید محتوا و موجودی؛ اطلاعات حساب پوشانده شده‌اند."),
  ] : [
    image("analytics", "NafasLand order analytics with shared filters and sales indicators", "Order analytics, monthly sales progress and shared filters. Account identifiers and commercial figures are redacted."),
    image("kpis", "Sales decomposition and ABC product analysis in NafasLand Admin", "Sales decomposition and revenue-based ABC product analysis. Actual business figures are redacted."),
    image("dashboard", "NafasLand Persian right-to-left administration dashboard", "Store overview, request status and shortcuts for daily operations."),
    image("products", "NafasLand product catalogue with search, stock and content status", "Product catalogue with search, pricing, content approval status and availability. Account identifiers are redacted."),
  ];
  return {
    slug: "nafasland-admin",
    title: fa ? "نفس‌لند؛ پنل مدیریت و تحلیل سفارش‌ها" : "NafasLand Admin — Store Management & Order Analytics",
    summary: fa
      ? "پنل اختصاصی مدیریت فروشگاه نفس‌لند با تحلیل سفارش‌ها، شاخص‌های فروش، تحلیل محصولات و مشتریان، مدیریت کاتالوگ و گردش تأیید درخواست‌ها؛ ساخته‌شده با Next.js و ASP.NET Core."
      : "A custom store administration platform combining order analytics, sales KPIs, product and customer insights, catalogue management and approval workflows, built with Next.js and ASP.NET Core.",
    description: fa
      ? "تیم فروشگاه برای تصمیم‌گیری روزانه به چیزی بیشتر از فهرست محصولات و سفارش‌ها نیاز داشت: دیدن روند فروش، شناخت محصولات درآمدساز، تشخیص مشتریان تکراری و پیدا کردن گلوگاه‌های پرداخت و انجام سفارش. نفس‌لند یک پنل مستقل روی API فروشگاه است که این تحلیل‌ها را کنار عملیات روزانه قرار می‌دهد. گزارش سفارش‌ها از یک آینهٔ محلی در SQL Server خوانده می‌شود و زمان آخرین همگام‌سازی به کاربر نمایش داده می‌شود؛ بنابراین تفاوت دادهٔ گزارش‌شده با اطلاعات لحظه‌ای فروشگاه روشن می‌ماند. کاتالوگ، قیمت و موجودی از مسیر یکپارچه‌سازی با پرتال مدیریت می‌شوند و عملیات حساس، مسیر درخواست و تأیید جداگانه دارند."
      : "The store team needed more than product and order lists: daily decisions depend on sales trends, revenue-driving products, repeat customers and bottlenecks in payment and fulfilment. NafasLand is an independent admin panel built around the existing store API, bringing those insights alongside everyday operations. Order reports read from a local SQL Server mirror and expose the latest synchronization time, making data freshness visible. Catalogue, price and stock operations use the portal integration, while sensitive changes follow a separate request-and-approval workflow.",
    role: fa ? "توسعه‌دهندهٔ فول‌استک" : "Full-Stack Developer",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "TanStack Query", "ASP.NET Core", "C#", "Entity Framework Core", "SQL Server", "Hangfire", "Docker", "Caddy"],
    highlights: fa ? [
      "تحلیل سفارش‌ها و مقایسه شاخص‌های فروش با دورهٔ قبل",
      "تحلیل ABC محصولات و بخش‌بندی RFM مشتریان",
      "ماندگاری مشتریان، قیف سفارش و تحلیل سبد خرید",
      "کاتالوگ محصولات، قیمت و موجودی متصل به API پرتال",
      "دسترسی مبتنی بر مجوز، گردش تأیید و گزارش فعالیت",
    ] : [
      "Order analytics with previous-period sales comparisons",
      "ABC product analysis and RFM customer segmentation",
      "Retention cohorts, order funnel and market basket analysis",
      "Portal-connected catalogue, pricing and inventory",
      "Permission-based access, approval workflows and activity logs",
    ],
    accent: "#6740A2", sourcePrivate: true,
    structuredData: { applicationCategory: "BusinessApplication", operatingSystem: "Web browser" },
    media: { thumbnail: screenshots[0] },
    seo: {
      title: fa ? "پنل مدیریت نفس‌لند | تحلیل سفارش‌ها، فروش و مشتریان" : "NafasLand Admin | Order, Sales & Customer Analytics",
      description: fa
        ? "نمونه‌کار فول‌استک حسن امینی: پنل نفس‌لند با تحلیل سفارش‌ها، شاخص‌های فروش، ABC و RFM، مدیریت محصولات و تأیید درخواست‌ها با Next.js و ASP.NET Core."
        : "Hassan Amini's full-stack case study: NafasLand Admin with order analytics, sales KPIs, ABC and RFM analysis, catalogue management and approval workflows.",
    },
    caseStudy: {
      tagline: fa
        ? "از مدیریت روزانهٔ فروشگاه تا شناخت رفتار مشتری و تحلیل سفارش‌ها؛ یک پنل متمرکز برای عملیات و تصمیم‌گیری مبتنی بر داده."
        : "From everyday store operations to customer insights and order analytics: one workspace for management and data-informed decisions.",
      primaryCta: { label: fa ? "مشاهدهٔ پنل · نیازمند ورود" : "View the panel · Sign-in required", href: "https://admin.nafasland.com" },
      secondaryCta: { label: fa ? "مشاهدهٔ تحلیل سفارش‌ها" : "Explore order analytics", href: "#order-analytics" },
      gallery: screenshots.slice(1),
      roleNote: fa
        ? "توسعهٔ رابط فارسی و RTL، سرویس‌های ASP.NET Core، مدل‌های داده، اتصال به API پرتال و مسیرهای مدیریت و تحلیل در یک پروژهٔ فول‌استک. بک‌اند به‌صورت Modular Monolith سازمان‌دهی شده و مسئولیت‌های هویت، کاتالوگ، سفارش، تأیید، مرجوعی و ثبت فعالیت در ماژول‌های جدا قرار دارند."
        : "Full-stack implementation spanning the Persian RTL interface, ASP.NET Core services, data models, portal API integration, administration and analytics. The backend is organized as a modular monolith, separating identity, catalogue, orders, approvals, returns and auditing.",
      features: fa ? [
        { title: "تحلیل سفارش‌ها و شاخص‌های فروش", body: "فروش خالص و ناخالص، سفارش‌های پرداخت‌شده، میانگین مبلغ و تعداد اقلام هر سفارش، نرخ تخفیف، پرداخت ناموفق و مرجوعی با مقایسهٔ دورهٔ قبل نمایش داده می‌شوند. فیلترهای تاریخ، محصول، واریانت، وضعیت، موقعیت، درگاه و روش ارسال به تحلیل‌ها یک زمینهٔ مشترک می‌دهند." },
        { title: "پیشرفت ماه و تجزیهٔ فروش", body: "نمای ماه شمسی، فروش تا پایان روزهای کامل، پیش‌بینی پایان ماه و امکان تعیین هدف فروش را کنار هم می‌آورد. تجزیهٔ فروش، تعداد مشتریان، سفارش هر مشتری و میانگین مبلغ سفارش را جدا می‌کند و فروش مهمان را مستقل نشان می‌دهد." },
        { title: "تحلیل ABC و عملکرد محصولات", body: "محصولات بر اساس درآمد و سهم تجمعی در کلاس‌های A، B و C قرار می‌گیرند. گزارش رشد و افت نسبت به دورهٔ قبل و نرخ مرجوعی هر محصول به تیم کمک می‌کند اولویت‌های کاتالوگ و پیگیری را بررسی کند؛ این اعداد به‌معنای سود محصول نیستند." },
        { title: "شناخت مشتریان با RFM و کوهورت", body: "مشتریان جدید، تکراری و مهمان جدا می‌شوند. بخش‌بندی RFM بر پایهٔ تازگی خرید، تعداد سفارش و مبلغ خرید، گروه‌هایی مانند مشتریان وفادار و در معرض ریزش را مشخص می‌کند. کوهورت‌های ماه شمسی بازگشت مشتریان را نشان می‌دهند؛ ارزش خرید تاریخی و فاصلهٔ خرید نیز گزارش می‌شوند." },
        { title: "قیف سفارش و سلامت عملیات", body: "مسیر ثبت، پرداخت و انجام سفارش، سن سفارش‌های منتظر انجام و نرخ موفقیت تلاش‌های پرداخت به تفکیک درگاه قابل بررسی است. نقشهٔ حرارتی روز و ساعت به وقت تهران و گزارش استان، شهر و روش ارسال، الگوهای عملیاتی را آشکار می‌کنند." },
        { title: "کوپن، تخفیف و تحلیل سبد خرید", body: "سفارش‌های دارای کوپن و بدون کوپن مقایسه می‌شوند. تحلیل جفت محصولاتِ خریداری‌شده با هم، پشتیبان و Lift را نمایش می‌دهد و زمینهٔ بررسی پیشنهاد محصول مکمل را فراهم می‌کند؛ همراهی آماری، رابطهٔ علت‌ومعلولی را ثابت نمی‌کند." },
        { title: "مدیریت کاتالوگ و موجودی", body: "جست‌وجو و صفحه‌بندی محصولات، وضعیت محتوا و موجودی، ایجاد و ویرایش محصول، ویرایشگر متن، دسته‌بندی‌ها، فیلترها و فیلدهای متا در دسترس‌اند. تغییر قیمت و موجودی محصولات موجود از مسیر واریانت‌ها انجام می‌شود تا مسئولیت عملیات شفاف بماند." },
        { title: "مجوزها، تأیید و ردگیری تغییرات", body: "مدیریت حساب ادمین‌ها، نقش‌ها و مجوزها، ساعت دسترسی سازمانی، درخواست و کارتابل تأیید، ثبت مرجوعی و گزارش فعالیت، کار تیمی را قابل کنترل می‌کنند. بک‌اند مجوزها را بررسی می‌کند و عملیات حساس پیش از اجرا از گردش تأیید عبور می‌کنند." },
        { title: "معماری یکپارچه‌سازی و استقرار", body: "Next.js و React در فرانت‌اند با TypeScript، Tailwind CSS و TanStack Query ترکیب شده‌اند. ASP.NET Core و EF Core روی SQL Server، ماژول‌های عملیاتی و آینهٔ محلی سفارش‌ها را پشتیبانی می‌کنند؛ Hangfire برای کارهای پس‌زمینه و Docker Compose و Caddy برای اجرای سرویس‌ها و پروکسی به کار رفته‌اند." },
      ] : [
        { title: "Order analytics and sales KPIs", body: "Net and gross sales, paid orders, average order value, items per order, discount rate, failed payments and returns are compared with the previous period. Shared filters cover dates, products, variants, status, location, gateway and shipping method." },
        { title: "Monthly progress and sales decomposition", body: "Persian-calendar monthly progress combines completed-day sales, a month-end projection and configurable sales targets. Sales decomposition separates customer count, orders per customer and average order value, with guest revenue shown independently." },
        { title: "ABC analysis and product performance", body: "Revenue and cumulative contribution classify products into A, B and C groups. Growth, decline and product return rates help the team investigate catalogue priorities. These revenue measures do not represent product profit." },
        { title: "RFM segmentation and retention cohorts", body: "New, repeat and guest customers are distinguished. RFM segmentation uses recency, frequency and monetary value to identify groups such as loyal and at-risk customers. Persian-calendar cohorts show repeat purchases, alongside historical customer purchase value and purchase intervals." },
        { title: "Order funnel and operational health", body: "Registered, paid and fulfilled orders form an operational funnel. Queue age and payment-attempt success by gateway expose potential bottlenecks. A Tehran-time day-and-hour heatmap and province, city and shipping breakdowns reveal operational patterns." },
        { title: "Coupons and market basket analysis", body: "Orders with and without coupons can be compared. Frequently co-purchased product pairs are reported with support and lift, providing evidence for investigating complementary-product suggestions. Statistical association does not establish causation." },
        { title: "Catalogue and inventory management", body: "Search and pagination, content and stock status, product creation and editing, rich-text content, categories, filters and metadata support daily catalogue work. Existing product prices and stock are updated through dedicated variant operations." },
        { title: "Permissions, approvals and auditability", body: "Admin accounts, roles and permissions, organizational access hours, request tracking, approval review, returns and activity logs make team operations controllable. Server-side permission checks and approval workflows guard sensitive changes." },
        { title: "Integration architecture and deployment", body: "The Next.js and React frontend uses TypeScript, Tailwind CSS and TanStack Query. ASP.NET Core and EF Core on SQL Server support business modules and the local order mirror. Hangfire handles background work; Docker Compose and Caddy provide service orchestration and proxying." },
      ],
      privacy: fa
        ? "این پنل یک سامانهٔ عملیاتی و نیازمند حساب مجاز است. تصاویر از محیط واقعی ثبت شده‌اند و اطلاعات حساب و ارقام تجاری در آن‌ها پوشانده شده‌اند؛ اطلاعات ورود و داده‌های شناسایی مشتریان در نمونه‌کار منتشر نشده‌اند."
        : "This is an operational system requiring an authorized account. Screenshots show the actual interface with account identifiers and commercial figures redacted. Login credentials and identifiable customer records are not published in this case study.",
      limitations: fa ? [
        "گزارش‌ها از آینهٔ محلی سفارش‌ها خوانده می‌شوند؛ آخرین زمان همگام‌سازی و پایان بازهٔ داده در پنل مشخص است.",
        "پیش‌بینی پایان ماه یک برآورد است؛ رشد مشاهده‌شده در گزارش، مدرک اثرگذاری این نرم‌افزار بر افزایش فروش نیست.",
        "کوهورت‌های ناتمام و شاخص‌های فاقد دادهٔ کافی با وضعیت مربوط نمایش داده می‌شوند. ارزش خرید تاریخی، پیش‌بینی ارزش آیندهٔ مشتری نیست.",
      ] : [
        "Reports read from the local order mirror; synchronization time and reporting cutoff are shown in the panel.",
        "The month-end projection is an estimate. Reported sales growth is not evidence that this software caused revenue growth.",
        "Incomplete cohorts and metrics without sufficient data are identified. Historical purchase value is not a prediction of future customer value.",
      ],
      faq: fa ? [
        { question: "تحلیل سفارش‌ها چه کمکی به مدیریت می‌کند؟", answer: "فروش و رفتار مشتری را کنار وضعیت پرداخت و انجام سفارش قرار می‌دهد تا تیم بتواند تغییرات دوره‌ای، محصولات درآمدساز، بازگشت مشتری و صف عملیات را بررسی کند." },
        { question: "پنل برای بازدیدکنندگان عمومی قابل استفاده است؟", answer: "خیر؛ لینک پنل به صفحهٔ ورود سامانهٔ واقعی می‌رود. معرفی امکانات و تصاویر پوشانده‌شده در این صفحه بدون حساب قابل مشاهده‌اند." },
        { question: "رابط پنل انگلیسی هم هست؟", answer: "رابط خود پنل فارسی و راست‌به‌چپ است. مطالعهٔ موردی این نمونه‌کار به دو زبان فارسی و انگلیسی ارائه شده است." },
      ] : [
        { question: "What makes order analytics central to this project?", answer: "It connects sales and customer behaviour with payment and fulfilment status, allowing the team to inspect period changes, revenue-driving products, retention and operational queues." },
        { question: "Can anyone use the live panel?", answer: "No. The link opens the real system's sign-in page. This case study and its redacted screenshots can be viewed without an account." },
        { question: "Does the admin panel have an English interface?", answer: "The panel itself has a Persian RTL interface. The portfolio case study is available in both Persian and English." },
      ],
    },
  };
}
