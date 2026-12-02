// TODO(placeholder): the prices in PRICING_TIERS (and the annual discount) are DEMO values.
// Replace them with the real plans and prices when available.
export interface CoreModule {
  slug: string;
  packageName: string;
  category: "Front of House" | "Kitchen" | "Inventory" | "Online & Delivery" | "Finance & VAT" | "Team & Growth";
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  iconName:
    | "MonitorSmartphone"
    | "ChefHat"
    | "Boxes"
    | "QrCode"
    | "BarChart3"
    | "Users";
  highlights: string[];
  capabilities: {
    title: string;
    detail: string;
  }[];
  metrics: { label: string; value: string }[];
}

export interface BusinessSolution {
  slug: string;
  name: string;
  shortDesc: string;
  heroSubtitle: string;
  challenges: string[];
  recommendedModules: string[];
  keyBenefits: { title: string; detail: string }[];
  badge: string;
  image: string;
  iconName:
    | "Utensils"
    | "Bike"
    | "Zap"
    | "Coffee"
    | "Croissant"
    | "Building2"
    | "Flame"
    | "Store";
}

export interface PricingTier {
  id: "starter" | "pro" | "enterprise" | "custom";
  name: string;
  subtitle: string;
  badge?: string;
  highlighted?: boolean;
  priceMonthlyBDT: number | null;
  priceAnnualBDT: number | null;
  priceMonthlyUSD: number | null;
  priceAnnualUSD: number | null;
  ctaLabel: string;
  highlights: string[];
}

export const CORE_MODULES: CoreModule[] = [
  {
    slug: "restaurant-pos-billing",
    packageName: "@restorapos/module-pos-core",
    category: "Front of House",
    title: "Billing & Table Management",
    shortTitle: "Billing & Tables",
    tagline: "Fast billing that keeps working offline, with a live table map",
    description:
      "Handle Dine-in, Takeaway, and Delivery orders from Web, Windows Desktop, Android Tablet, or Mobile. It keeps working offline and syncs in real time, so billing never stops even if the internet drops.",
    iconName: "MonitorSmartphone",
    highlights: [
      "Visual drag-and-drop floor zones with 5 live table statuses (Vacant, Occupied, Reserved, Billing, Cleaning)",
      "Split-bill, table shift/merge, customizable quick-action ribbon, built-in calculator & calendar",
      "Dynamic 80mm/58mm thermal receipts, NBR Mushak-6.3 VAT invoice & Modern QR Brand receipt with Wi-Fi + Review QR",
      "Anti-fraud void & refund workflow protected by Manager PIN and immutable void audit ledger",
    ],
    capabilities: [
      {
        title: "Offline-First Multi-Device Sync",
        detail:
          "Your counter and tablet POS apps save orders locally when offline and automatically sync to the cloud once reconnected.",
      },
      {
        title: "MFS & Card Payment Verification",
        detail:
          "Built-in TrxID verification for bKash, Nagad, Rocket, plus SSLCommerz, City Bank POS, BRAC Bank SkyPOS, and split payments.",
      },
      {
        title: "4-Digit Staff PIN Fast Switch",
        detail:
          "Cashiers and waiters switch shifts in under 2 seconds with PIN login while every action is attributed to their RBAC profile.",
      },
      {
        title: "Cash Drawer Shift & Z-Report",
        detail:
          "Track opening float, expected cash, counted cash, variance alerts, and channel-wise Z-Report shift closures.",
      },
    ],
    metrics: [
      { label: "Works Offline", value: "Yes" },
      { label: "Table Statuses", value: "5 Live" },
      { label: "Receipt Formats", value: "4 Templates" },
    ],
  },
  {
    slug: "kitchen-kds-cds",
    packageName: "@restorapos/module-kitchen-kds",
    category: "Kitchen",
    title: "Kitchen Screens & Order Tickets",
    shortTitle: "Kitchen Screens",
    tagline: "Every order reaches the right kitchen station instantly, with sound alerts",
    description:
      "Eliminate paper chaos between waiters and chefs. Route every order item automatically to the Main Kitchen, Grill, Bar, Dessert or Fry station, with a customer display screen and printed KOT slips as a backup.",
    iconName: "ChefHat",
    highlights: [
      "5 dedicated kitchen station queues: Main Kitchen, Grill, Bar, Dessert & Fry",
      "Instant kitchen ticket alerts with sound and 1-tap mark as Ready",
      "Customer Display System (CDS) showing live itemized cart, VAT & QR payment on counter screens",
      "Instant spice-level & modifier callouts (e.g., Extra Hot Naga, No Onion, Bangla Kitchen Notes)",
    ],
    capabilities: [
      {
        title: "Automated Station Routing",
        detail:
          "Steaks go straight to Grill, mocktails to Bar, and Kacchi to Main Kitchen — zero manual sorting required.",
      },
      {
        title: "Bilingual Bangla Kitchen Notes",
        detail:
          "Waiters can attach custom Bangla or English preparation notes that appear clearly on both KDS screens and KOT slips.",
      },
      {
        title: "Kitchen Waste & Spoilage Log",
        detail:
          "Record burnt, expired, or returned dishes right from the kitchen module to automatically adjust food cost margins.",
      },
      {
        title: "Live Waiter Ready Alerts",
        detail:
          "The moment a chef bumps a KDS ticket, waiters and the order tracker receive an instant Ready notification.",
      },
    ],
    metrics: [
      { label: "Kitchen Stations", value: "5 Routed" },
      { label: "Order Updates", value: "Real-time" },
      { label: "Alerts", value: "Sound + Screen" },
    ],
  },
  {
    slug: "inventory-bom-purchasing",
    packageName: "@restorapos/module-inventory-bom",
    category: "Kitchen",
    title: "Inventory & Recipe Costing",
    shortTitle: "Inventory",
    tagline: "Know your stock and food cost down to the gram",
    description:
      "Connect every menu dish to its exact raw material recipe (BOM). Whenever an item is sold or produced, RestoraPOS ERP automatically deducts stock, triggers low-stock alerts, and updates supplier purchase payables.",
    iconName: "Boxes",
    highlights: [
      "Link every menu dish to its exact recipe ingredients and unit costs",
      "Real-time raw material stock monitoring with minimum threshold alerts",
      "Purchase orders, supplier invoice entry, and automated supplier payable ledger",
      "Food margin variance tracking comparing theoretical recipe cost vs. actual usage & waste",
    ],
    capabilities: [
      {
        title: "Production & Prep Batching",
        detail:
          "Log central kitchen prep batches (gravies, marinades, kacchi pots) and convert raw stock into semi-finished goods.",
      },
      {
        title: "Automated Low-Stock WebSocket Alerts",
        detail:
          "Managers receive instant inventory alerts before best-selling ingredients run out during peak dinner rush.",
      },
      {
        title: "Supplier Payable Ledger",
        detail:
          "Track vendor credit, partial payments, purchase history, and raw material price fluctuations over time.",
      },
      {
        title: "Waste & Pilferage Prevention",
        detail:
          "Cross-check daily waste logs against stock counts to eliminate silent kitchen shrinkage.",
      },
    ],
    metrics: [
      { label: "Waste Tracking", value: "Built-in" },
      { label: "Stock Tracking", value: "Gram-Level" },
      { label: "Low-Stock Alerts", value: "Automatic" },
    ],
  },
  {
    slug: "online-ordering-qr-menu",
    packageName: "@restorapos/module-omnichannel",
    category: "Online & Delivery",
    title: "Online Orders & QR Menu",
    shortTitle: "Online & QR Orders",
    tagline: "Take direct orders with no commission, and track Foodpanda & Pathao sales",
    description:
      "Launch your own branded Next.js online ordering storefront with live order tracking, table QR self-ordering, and online table reservations — while tracking net revenue across Foodpanda, Pathao Food, and HungryNaki.",
    iconName: "QrCode",
    highlights: [
      "Your own online menu with search, Halal tags, cart and direct checkout",
      "Table QR self-ordering that fires orders directly into POS & KDS without waiter bottlenecks",
      "Live order status tracking page so guests see when food is ready",
      "Track commissions and net payouts across Foodpanda, Pathao Food and HungryNaki",
    ],
    capabilities: [
      {
        title: "WhatsApp Ordering & Receipt Alerts",
        detail:
          "Accept orders via WhatsApp and send automated digital receipts and live order status updates to guests.",
      },
      {
        title: "Online Table Reservations",
        detail:
          "Guests book tables online by party size and time slot, automatically reserving seats on your visual floor map.",
      },
      {
        title: "Delivery Commission & Net Payout Audit",
        detail:
          "See gross sales vs. platform commissions and net payout per aggregator so you never lose margin on delivery apps.",
      },
      {
        title: "Zero-Commission Direct Orders",
        detail:
          "Convert repeat aggregator buyers into direct customers using QR flyers and loyalty points on every receipt.",
      },
    ],
    metrics: [
      { label: "Direct Order Fee", value: "0%" },
      { label: "Aggregators Tracked", value: "3+ Apps" },
      { label: "Order Tracking", value: "Live Sync" },
    ],
  },
  {
    slug: "reports-bcg-nbr-finance",
    packageName: "@restorapos/module-finance-nbr",
    category: "Front of House",
    title: "Reports & VAT",
    shortTitle: "Reports & VAT",
    tagline: "See what sells and what earns, and handle Bangladesh VAT with confidence",
    description:
      "Make data-backed decisions with 10 specialized restaurant reports, one-click Excel (.xlsx) export, daily Income & Expense P&L, and full Bangladesh NBR Mushak-6.3 VAT & BIN compliance.",
    iconName: "BarChart3",
    highlights: [
      "10 built-in reports: Sales, Menu Profitability, Waste, Food Margin, Due Register (বাকি খাতা), Waiter Performance, Purchases, Complimentary, Discounts & Categories",
      "Menu Profitability report showing your best-selling and highest-margin dishes",
      "Full NBR Mushak-6.3 VAT, Supplementary Duty (SD), Service Charge & BIN receipt compliance",
      "One-click Excel (.xlsx) export and real-time Executive Analytics Dashboard",
    ],
    capabilities: [
      {
        title: "BCG Menu Engineering Matrix",
        detail:
          "Automatically plot item popularity against profit margin to highlight high-profit Stars and low-margin Dogs.",
      },
      {
        title: "Due Register (বাকি খাতা)",
        detail:
          "Digitally track corporate accounts, VIP credit tabs, and partial due settlements with complete audit history.",
      },
      {
        title: "Daily P&L & Expense Ledger",
        detail:
          "Record rent, utilities, staff advances, and bazaar expenses to see true daily net profit alongside POS revenue.",
      },
      {
        title: "Inclusive & Exclusive Tax Rules",
        detail:
          "Configure VAT, SD, and Service Charge per order type (Dine-in vs. Takeaway) in full NBR Mushak-6.3 format.",
      },
    ],
    metrics: [
      { label: "Report Modules", value: "10 Built-In" },
      { label: "Export Format", value: "Excel .xlsx" },
      { label: "Tax Compliance", value: "Mushak-6.3" },
    ],
  },
  {
    slug: "hrm-crm-rbac-saas",
    packageName: "@restorapos/module-hrm-rbac",
    category: "Online & Delivery",
    title: "Staff, Customers & Branches",
    shortTitle: "Staff & Branches",
    tagline: "Manage attendance, reward regular guests and control every branch",
    description:
      "Scale effortlessly from a single cafe to a nationwide franchise. Manage 30-day staff attendance and payroll, reward VIP diners with loyalty points, enforce 5-role × 17-permission RBAC, and provision branches from one Super Admin hub.",
    iconName: "Users",
    highlights: [
      "30-day staff attendance tracking, shift rosters, and payroll calculation",
      "VIP Customer CRM with loyalty points, lifetime spend tracking & redemption at checkout",
      "5 staff roles (Admin, Manager, Cashier, Waiter, Chef) with 17 permission controls",
      "Bilingual English & Bangla (বাংলা) interface plus multi-branch control",
    ],
    capabilities: [
      {
        title: "Strict Permission & Screen Masking",
        detail:
          "Hide sensitive revenue dashboards, cost margins, and void controls from unauthorized staff roles automatically.",
      },
      {
        title: "Multi-Currency & Bilingual Ready",
        detail:
          "Switch seamlessly between English and Bangla UI, with configurable BDT (৳), USD, EUR, AED, and SAR currencies.",
      },
      {
        title: "Waiter Performance Leaderboard",
        detail:
          "Measure orders served, average ticket size, and upsell volume per waiter to reward top performers.",
      },
      {
        title: "Super Admin Multi-Branch Control",
        detail:
          "Provision new branches or SaaS tenants, configure plan feature gates, and monitor cloud sync health centrally.",
      },
    ],
    metrics: [
      { label: "RBAC Matrix", value: "5 Roles × 17" },
      { label: "Languages", value: "EN & বাংলা" },
      { label: "Architecture", value: "Multi-Tenant" },
    ],
  },
];

export const CRUCIAL_FEATURES = [
  {
    title: "Offline-First POS Billing",
    desc: "Terminals keep running without internet and sync to the cloud automatically.",
    tag: "Zero Downtime",
  },
  {
    title: "Visual Drag-and-Drop Floor Plan",
    desc: "Manage dining zones and tables with 5 live statuses: Vacant, Occupied, Reserved, Billing, and Cleaning.",
    tag: "Dine-In",
  },
  {
    title: "Station-Routed KDS & Audio Alerts",
    desc: "Tickets are routed to Main Kitchen, Grill, Bar, Dessert & Fry stations in real time.",
    tag: "Kitchen",
  },
  {
    title: "NBR Mushak-6.3 VAT & BIN Receipts",
    desc: "Print 80mm, 58mm, Mushak-6.3 tax invoices, or Modern QR Brand receipts with Wi-Fi & review QR codes.",
    tag: "Compliance",
  },
  {
    title: "bKash, Nagad, Rocket & SSLCommerz",
    desc: "Built-in MFS TrxID verification, split-bill checkout, plus City Bank & BRAC Bank POS terminal support.",
    tag: "Payments",
  },
  {
    title: "Foodpanda, Pathao & HungryNaki Sync",
    desc: "Track platform commissions (28%/25%/20%), rider handoffs, and true net revenue across delivery apps.",
    tag: "Aggregators",
  },
  {
    title: "BCG Menu Profitability Matrix",
    desc: "Identify Stars, Plowhorses, Puzzles, and Dogs across your menu to optimize pricing and margins.",
    tag: "Analytics",
  },
  {
    title: "Recipe Costing & Kitchen Waste Log",
    desc: "Auto-deduct raw ingredients per dish sold and log spoilage/waste to protect your food cost percentage.",
    tag: "Inventory",
  },
  {
    title: "Anti-Fraud Manager PIN Void Audit",
    desc: "Every void, refund, and manual discount requires Manager PIN approval and writes to an immutable audit log.",
    tag: "Security",
  },
  {
    title: "Due Register (বাকি খাতা) & P&L",
    desc: "Manage corporate/VIP credit dues, daily expenses, supplier payables, and automated shift Z-Reports.",
    tag: "Finance",
  },
  {
    title: "QR Table Ordering & WhatsApp Bot",
    desc: "Let guests scan, order, track live order status, and receive WhatsApp order confirmations & receipts.",
    tag: "Omnichannel",
  },
  {
    title: "Bilingual English & বাংলা Interface",
    desc: "Instant UI language switching plus Bangla kitchen notes so every cashier, waiter, and chef works effortlessly.",
    tag: "Localized",
  },
] as const;

export const TEN_REPORT_MODULES = [
  { name: "Sales Summary", desc: "Hourly, daily & channel-wise gross/net revenue breakdown" },
  { name: "Menu Profitability", desc: "Profitability vs. popularity quadrant analysis for menu engineering" },
  { name: "Waste & Spoilage", desc: "Tracked kitchen waste cost by ingredient, reason & shift" },
  { name: "Food Margin Report", desc: "Recipe Costing cost vs. selling price margin per dish" },
  { name: "Due Register (বাকি খাতা)", desc: "Customer & corporate credit balances with payment history" },
  { name: "Waiter Performance", desc: "Orders handled, total sales & average check by staff" },
  { name: "Purchase Report", desc: "Raw material procurement volume & supplier invoice ledger" },
  { name: "Complimentary Log", desc: "Owner/VIP complimentary items with reason & approver" },
  { name: "Discounts & Void Audit", desc: "PIN-verified voids, refunds & manual discounts tracking" },
  { name: "Category Sales", desc: "Revenue share across Biriyani, Grill, Beverages & Desserts" },
] as const;

export const PLATFORM_ARCHITECTURE = [
  {
    layer: "Web POS & Online Storefront",
    tech: "Any Modern Browser",
    detail: "Run billing, reports, QR menus, and your online ordering page directly in Chrome, Edge, or Safari.",
  },
  {
    layer: "Instant Counter-to-Kitchen Sync",
    tech: "Real-Time Cloud Sync",
    detail: "Orders, kitchen updates, and table status changes sync across all screens in real time.",
  },
  {
    layer: "Desktop, Tablet & Mobile POS",
    tech: "Windows, Android & Tablets",
    detail: "Fast counter, kitchen, and waiter apps that keep working offline and sync automatically.",
  },
  {
    layer: "Secure Cloud Backup & Branches",
    tech: "Automatic Cloud Backup",
    detail: "Every branch stays securely isolated with live cloud backup and central owner access.",
  },
] as const;

export const INTEGRATIONS = [
  { name: "bKash", category: "MFS & TrxID Verify", badge: "Bangladesh", logo: "/logos/bkash.png", tint: "bg-pink-50 border-pink-100" },
  { name: "Nagad", category: "MFS & TrxID Verify", badge: "Bangladesh", logo: "/logos/nagad.png", tint: "bg-orange-50 border-orange-100" },
  { name: "Rocket", category: "MFS & TrxID Verify", badge: "Bangladesh", logo: "/logos/rocket.svg", tint: "bg-purple-50 border-purple-100" },
  { name: "SSLCommerz", category: "Online Payment Gateway", badge: "Cards & MFS", logo: "/logos/sslcommerz.png", tint: "bg-blue-50 border-blue-100" },
  { name: "Foodpanda", category: "Commission & Payout Tracker", badge: "Delivery", logo: "/logos/foodpanda.svg", tint: "bg-rose-50 border-rose-100" },
  { name: "Pathao Food", category: "Commission & Payout Tracker", badge: "Delivery", logo: "/logos/pathao.png", tint: "bg-red-50 border-red-100" },
  { name: "HungryNaki", category: "Commission & Payout Tracker", badge: "Delivery", logo: "/logos/hungrynaki.svg", tint: "bg-orange-50 border-orange-100" },
  { name: "NBR Mushak-6.3", category: "VAT & BIN Compliance", badge: "Tax Ready", logo: "/logos/nbr.svg", tint: "bg-emerald-50 border-emerald-100" },
  { name: "WhatsApp", category: "Orders & Digital Receipts", badge: "Messaging", logo: "/logos/whatsapp.svg", tint: "bg-green-50 border-green-100" },
  { name: "City Bank POS", category: "EDC Card Terminal", badge: "Banking", logo: "/logos/citybank.png", tint: "bg-red-50 border-red-100" },
  { name: "BRAC SkyPOS", category: "Card Settlement", badge: "Banking", logo: "/logos/bracbank.png", tint: "bg-sky-50 border-sky-100" },
  { name: "Thermal 80/58mm", category: "ESC/POS Receipt & KOT", badge: "Hardware", logo: "/logos/thermal.svg", tint: "bg-slate-100 border-slate-200" },
] as const;

export const BUSINESS_SOLUTIONS: BusinessSolution[] = [
  {
    slug: "fine-dining",
    name: "Fine Dining Restaurant",
    badge: "Table Service",
    image: "/images/solutions/fine-dining.jpg",
    iconName: "Utensils",
    shortDesc: "Visual floor maps, multi-course KOT routing, split bills, table merge & VIP loyalty CRM.",
    heroSubtitle: "Deliver effortless hospitality with interactive floor zones, station-routed KDS, and Mushak-6.3 billing.",
    challenges: [
      "Slow table turnover during peak dinner rush",
      "Split-bill and table-merge confusion at checkout",
      "Dishes from Grill, Bar, and Main Kitchen arriving out of sync",
    ],
    recommendedModules: ["restaurant-pos-billing", "kitchen-kds-cds", "hrm-crm-rbac-saas"],
    keyBenefits: [
      { title: "Interactive Floor Map", detail: "See Vacant, Occupied, Reserved, Billing, and Cleaning tables across multiple floors at a glance." },
      { title: "5-Station KDS Coordination", detail: "Route courses automatically to Main Kitchen, Grill, Bar, Dessert, and Fry stations." },
      { title: "VIP Guest CRM & Reservations", detail: "Track guest preferences, loyalty points, and online table bookings in one place." },
    ],
  },
  {
    slug: "cloud-kitchen",
    name: "Cloud & Ghost Kitchen",
    badge: "High-Volume Delivery",
    image: "/images/solutions/cloud-kitchen.jpg",
    iconName: "Bike",
    shortDesc: "Track Foodpanda, Pathao Food & HungryNaki commissions alongside direct online ordering.",
    heroSubtitle: "Maximize delivery profit margins with centralized KDS, aggregator commission tracking, and recipe BOM.",
    challenges: [
      "Hidden profit loss from 20%–28% delivery app commissions",
      "Managing multiple virtual brands from one kitchen",
      "High ingredient wastage without recipe-level stock deduction",
    ],
    recommendedModules: ["online-ordering-qr-menu", "kitchen-kds-cds", "inventory-bom-purchasing"],
    keyBenefits: [
      { title: "Net Aggregator Revenue", detail: "Automatically calculate net payout after Foodpanda, Pathao Food, and HungryNaki commissions." },
      { title: "Zero-Commission Direct Store", detail: "Convert repeat buyers to your own online ordering portal with live order tracking." },
      { title: "Gram-Level Recipe Costing", detail: "Auto-deduct packaging and raw ingredients on every delivery order." },
    ],
  },
  {
    slug: "quick-service-restaurant",
    name: "Quick Service (QSR)",
    badge: "Fast Counter",
    image: "/images/solutions/quick-service-restaurant.jpg",
    iconName: "Zap",
    shortDesc: "Sub-3-second counter billing, Customer Display System (CDS), and offline-first speed.",
    heroSubtitle: "Clear queues faster with 1-tap combo modifiers, CDS customer screens, and instant bKash/Nagad verification.",
    challenges: [
      "Long counter queues during lunch and evening rush",
      "Billing halts whenever broadband internet fluctuates",
      "Cashier void fraud or unrecorded discounts",
    ],
    recommendedModules: ["restaurant-pos-billing", "kitchen-kds-cds", "reports-bcg-nbr-finance"],
    keyBenefits: [
      { title: "Works Offline", detail: "Counter billing keeps running even with zero internet." },
      { title: "Customer Display System", detail: "Show guests live items, totals, and QR payment codes to build trust and speed up checkout." },
      { title: "Manager PIN Anti-Fraud", detail: "Lock voids and refunds behind Manager PIN approval with full audit logs." },
    ],
  },
  {
    slug: "cafe-coffee-shop",
    name: "Cafe & Coffee Shop",
    badge: "Modifiers & Loyalty",
    image: "/images/solutions/cafe-coffee-shop.jpg",
    iconName: "Coffee",
    shortDesc: "Custom drink modifiers, QR table ordering, Wi-Fi QR receipts & repeat customer rewards.",
    heroSubtitle: "Serve customized beverages faster with taste/modifier presets, QR table ordering, and VIP loyalty points.",
    challenges: [
      "Complex drink customizations (milk type, sugar level, extra shot)",
      "Guests waiting for waiters just to order a refill",
      "Tracking milk, bean, and syrup consumption accurately",
    ],
    recommendedModules: ["restaurant-pos-billing", "online-ordering-qr-menu", "inventory-bom-purchasing"],
    keyBenefits: [
      { title: "Rich Modifier & Taste Habits", detail: "1-tap add-ons for espresso shots, ice levels, syrups, and dietary preferences." },
      { title: "Modern QR Brand Receipts", detail: "Print café Wi-Fi credentials and Google Review QR codes right on every thermal receipt." },
      { title: "Loyalty Points CRM", detail: "Turn daily coffee visitors into regulars with automated point accrual & redemption." },
    ],
  },
  {
    slug: "bakery-confectionery",
    name: "Bakery & Confectionery",
    badge: "Batch Production",
    image: "/images/solutions/bakery-confectionery.jpg",
    iconName: "Croissant",
    shortDesc: "Recipe Costing batch production, raw material stock alerts, wastage logs & fast counter POS.",
    heroSubtitle: "Manage daily baking batches, shelf-life waste tracking, and multi-outlet counter sales effortlessly.",
    challenges: [
      "High daily spoilage of perishable baked goods",
      "Difficulty tracking flour, butter, and cream usage per batch",
      "Peak evening checkout bottlenecks",
    ],
    recommendedModules: ["inventory-bom-purchasing", "restaurant-pos-billing", "reports-bcg-nbr-finance"],
    keyBenefits: [
      { title: "Production BOM Module", detail: "Convert raw ingredients into finished pastry/cake batches with exact unit cost tracking." },
      { title: "Daily Spoilage & Waste Report", detail: "Log unsold items at shift close to optimize tomorrow's baking quantities." },
      { title: "Fast 58mm/80mm Thermal Billing", detail: "Print crisp itemized receipts and NBR Mushak-6.3 VAT slips in under 2 seconds." },
    ],
  },
  {
    slug: "franchise-multi-branch",
    name: "Franchise & Multi-Branch",
    badge: "Enterprise ERP",
    image: "/images/solutions/franchise-multi-branch.jpg",
    iconName: "Building2",
    shortDesc: "Multi-tenant Super Admin, centralized menu pricing, RBAC permissions & consolidated P&L.",
    heroSubtitle: "Monitor every outlet in real time with multi-tenant isolation, centralized menus, and branch-level analytics.",
    challenges: [
      "No real-time visibility across multiple city branches",
      "Inconsistent menu pricing and tax rules between outlets",
      "Staff accessing sensitive revenue figures across branches",
    ],
    recommendedModules: ["hrm-crm-rbac-saas", "reports-bcg-nbr-finance", "inventory-bom-purchasing"],
    keyBenefits: [
      { title: "Multi-Tenant Super Admin", detail: "Provision new outlets, manage SaaS feature gates, and monitor cloud sync status centrally." },
      { title: "5 Roles × 17 RBAC Permissions", detail: "Enforce strict role-based screen masking across cashiers, waiters, chefs, and branch managers." },
      { title: "Consolidated Excel Exports", detail: "Compare Menu Profitability, food margins, and Z-Reports across all branches in 1 click." },
    ],
  },
  {
    slug: "biryani-kacchi-house",
    name: "Biryani & Kacchi House",
    badge: "High-Throughput",
    image: "/images/solutions/biryani-kacchi-house.jpg",
    iconName: "Flame",
    shortDesc: "Built for Dhaka's busiest dining rooms: bulk portion tracking, Bangla notes & Due Register.",
    heroSubtitle: "Handle massive weekend rushes with fast takeaway tokens, Bangla kitchen notes, and Mushak-6.3 VAT.",
    challenges: [
      "Extreme peak-hour order spikes for Dine-in and Takeaway",
      "Tracking bulk mutton, rice, and spice costs per handi/batch",
      "Managing corporate event credit accounts (বাকি খাতা)",
    ],
    recommendedModules: ["restaurant-pos-billing", "inventory-bom-purchasing", "reports-bcg-nbr-finance"],
    keyBenefits: [
      { title: "Bilingual EN & বাংলা Workflow", detail: "Waiters and kitchen staff can read orders and special notes (e.g., Extra Hot Naga) in Bangla." },
      { title: "Built-In Due Register (বাকি খাতা)", detail: "Track corporate bulk orders and repeat customer credit with full settlement receipts." },
      { title: "Instant bKash/Nagad Checkout", detail: "Verify digital MFS payments quickly without slowing down the cash counter." },
    ],
  },
  {
    slug: "food-court-canteen",
    name: "Food Court & Canteen",
    badge: "Multi-Counter",
    image: "/images/solutions/food-court-canteen.jpg",
    iconName: "Store",
    shortDesc: "High-speed token printing, multi-station routing, cashless MFS & corporate credit tabs.",
    heroSubtitle: "Streamline high-volume food courts and corporate canteens with instant token queues and shift Z-Reports.",
    challenges: [
      "Hundreds of transactions per hour during lunch breaks",
      "Managing employee credit tabs and monthly settlements",
      "Reconciling cash, card, and MFS across multiple shifts",
    ],
    recommendedModules: ["restaurant-pos-billing", "kitchen-kds-cds", "hrm-crm-rbac-saas"],
    keyBenefits: [
      { title: "Lightning-Fast Token & KOT", detail: "Issue sequential counter tokens and route items to prep stations instantaneously." },
      { title: "Shift Cash Drawer Z-Reports", detail: "Reconcile opening float, expected cash, and MFS totals per cashier shift with zero leakage." },
      { title: "Corporate Due Ledger", detail: "Maintain employee or department credit accounts with 1-click Excel billing exports." },
    ],
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    subtitle: "For cafes, food trucks & single-counter outlets getting started.",
    priceMonthlyBDT: 1000,
    priceAnnualBDT: 900,
    priceMonthlyUSD: 39,
    priceAnnualUSD: 35,
    ctaLabel: "Start 14-Day Free Trial",
    highlights: [
      "1 Outlet & 2 POS Terminals (Web, Windows, Android)",
      "Offline billing with automatic sync",
      "Dine-in, Takeaway & Delivery Order Modes",
      "80mm / 58mm Thermal Receipts & KOT Printing",
      "NBR Mushak-6.3 VAT & BIN Compliance",
      "bKash, Nagad & Rocket Payment Recording",
      "Bilingual English & বাংলা Interface",
      "Core Sales Summary & Shift Z-Reports",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    subtitle: "Complete automation for growing restaurants & cloud kitchens.",
    badge: "Most Popular",
    highlighted: true,
    priceMonthlyBDT: 2500,
    priceAnnualBDT: 2250,
    priceMonthlyUSD: 69,
    priceAnnualUSD: 62,
    ctaLabel: "Start 14-Day Free Trial",
    highlights: [
      "Everything in Starter, plus:",
      "Visual Floor Plan (Zones, Shift & Merge Tables)",
      "5-Station Kitchen Screen & Customer Order Display",
      "Recipe & Ingredient Stock, Purchasing & Waste Logs",
      "QR Table Ordering & Branded Online Storefront",
      "Foodpanda, Pathao Food & HungryNaki Commission Tracker",
      "All 10 Daily & Profit Reports + Excel Export",
      "Anti-Fraud Manager PIN Void Audit & Due Register (বাকি খাতা)",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    subtitle: "Full ERP power for multi-branch restaurants & dining groups.",
    priceMonthlyBDT: 5000,
    priceAnnualBDT: 4500,
    priceMonthlyUSD: 119,
    priceAnnualUSD: 107,
    ctaLabel: "Book Enterprise Demo",
    highlights: [
      "Everything in Pro, plus:",
      "Up to 5 Outlets with Centralized Cloud Sync",
      "30-Day Staff HRM Attendance & Payroll Module",
      "VIP Customer Loyalty CRM & WhatsApp Receipts",
      "SSLCommerz & Bank EDC POS Integration",
      "Staff Roles & Permissions (5 Roles × 17 Controls)",
      "Dedicated Onboarding & Priority 24/7 Support",
      "Custom Domain for Online Ordering Portal",
    ],
  },
  {
    id: "custom",
    name: "Custom Franchise",
    subtitle: "White-label multi-tenant SaaS & dedicated infrastructure.",
    priceMonthlyBDT: null,
    priceAnnualBDT: null,
    priceMonthlyUSD: null,
    priceAnnualUSD: null,
    ctaLabel: "Contact Sales",
    highlights: [
      "Unlimited Outlets & Central Franchise Admin",
      "Dedicated cloud servers for your group",
      "Custom ERP / Accounting / Hardware Integrations",
      "Custom Branded Web & Mobile POS Apps",
      "Priority Dedicated Support & On-Site Training",
    ],
  },
];

export const PRICING_COMPARISON_ROWS: {
  category: string;
  feature: string;
  starter: boolean | string;
  pro: boolean | string;
  enterprise: boolean | string;
  custom: boolean | string;
}[] = [
  { category: "POS & Floor", feature: "Web, Windows & Android Offline-Ready POS", starter: true, pro: true, enterprise: true, custom: true },
  { category: "POS & Floor", feature: "Visual Drag-and-Drop Floor Plan & Merge", starter: false, pro: true, enterprise: true, custom: true },
  { category: "POS & Floor", feature: "Split-Bill & Manager PIN Void Audit", starter: true, pro: true, enterprise: true, custom: true },
  { category: "POS & Floor", feature: "NBR Mushak-6.3 VAT & QR Brand Receipts", starter: true, pro: true, enterprise: true, custom: true },
  { category: "Kitchen", feature: "5-Station KDS (Kitchen/Grill/Bar/Dessert/Fry)", starter: false, pro: true, enterprise: true, custom: true },
  { category: "Kitchen", feature: "Customer Display System (CDS)", starter: false, pro: true, enterprise: true, custom: true },
  { category: "Kitchen", feature: "Kitchen Waste & Spoilage Audit Log", starter: false, pro: true, enterprise: true, custom: true },
  { category: "Inventory", feature: "Raw Material Stock & Low-Stock Alerts", starter: "Basic", pro: true, enterprise: true, custom: true },
  { category: "Inventory", feature: "Recipe Costing, Stock & Supplier Payables", starter: false, pro: true, enterprise: true, custom: true },
  { category: "Omnichannel", feature: "Your Own Online Ordering & Live Order Tracker", starter: false, pro: true, enterprise: true, custom: true },
  { category: "Omnichannel", feature: "QR Table Self-Ordering & Reservations", starter: false, pro: true, enterprise: true, custom: true },
  { category: "Omnichannel", feature: "Foodpanda / Pathao / HungryNaki Net Tracker", starter: false, pro: true, enterprise: true, custom: true },
  { category: "Omnichannel", feature: "WhatsApp Orders & Digital Receipt Alerts", starter: false, pro: false, enterprise: true, custom: true },
  { category: "Finance", feature: "10 Daily & Profit Reports + Excel Export", starter: "3 Reports", pro: "All 10", enterprise: "All 10", custom: "Custom BI" },
  { category: "Finance", feature: "Due Register (বাকি খাতা) & Daily P&L Ledger", starter: false, pro: true, enterprise: true, custom: true },
  { category: "Finance", feature: "bKash / Nagad / Rocket / SSLCommerz", starter: "Manual", pro: "TrxID Verify", enterprise: "Full Gateway", custom: "Full Gateway" },
  { category: "Enterprise", feature: "30-Day Staff HRM Attendance & VIP CRM", starter: false, pro: false, enterprise: true, custom: true },
  { category: "Enterprise", feature: "Staff Roles & Access Control (5 Roles × 17)", starter: "Basic", pro: true, enterprise: true, custom: true },
  { category: "Enterprise", feature: "Multi-Branch Outlets Included", starter: "1 Outlet", pro: "1 Outlet", enterprise: "Up to 5", custom: "Unlimited" },
];

export const FAQS = [
  {
    q: "Does RestoraPOS ERP work if my restaurant internet goes down?",
    a: "Yes. Our Windows, tablet and mobile POS apps store data on the device. You can keep taking Dine-in, Takeaway, and Delivery orders and printing thermal receipts with zero internet. Once the internet returns, every invoice automatically syncs to your cloud account.",
  },
  {
    q: "Is it compliant with Bangladesh NBR Mushak-6.3 VAT & BIN requirements?",
    a: "Absolutely. RestoraPOS ERP supports inclusive and exclusive VAT, Supplementary Duty (SD), Service Charge, and prints NBR Mushak-6.3 formatted thermal invoices (80mm & 58mm) with your registered BIN number.",
  },
  {
    q: "Can we verify bKash, Nagad, Rocket, and SSLCommerz payments inside the POS?",
    a: "Yes. Cashiers can accept split payments across Cash, Card (City Bank / BRAC Bank EDC), Loyalty Points, and MFS (bKash, Nagad, Rocket) with built-in TrxID verification and SSLCommerz online checkout support.",
  },
  {
    q: "How does Foodpanda, Pathao Food, and HungryNaki tracking work?",
    a: "The Delivery module lets you set your actual commission rate for Foodpanda, Pathao Food, and HungryNaki, track riders, and see your real net payout after fees.",
  },
  {
    q: "Does the software support both English and Bangla (বাংলা)?",
    a: "Yes! Staff can toggle the interface between English and Bangla anytime, and waiters can attach Bangla kitchen notes to orders so chefs read preparation instructions clearly on KDS screens and KOT slips.",
  },
  {
    q: "What hardware do I need to get started?",
    a: "RestoraPOS ERP runs on any modern browser (Chrome, Edge, Safari) as well as native Windows PCs, Android tablets, and smartphones. It works with standard 80mm/58mm USB, LAN, or Bluetooth ESC/POS thermal receipt & KOT printers and cash drawers.",
  },
  {
    q: "How does RestoraPOS ERP prevent cashier fraud or unauthorized voids?",
    a: "Every void, refund, or manual discount requires a Manager PIN and is permanently recorded in the Void Audit Log. Combined with 5 staff roles and 17 permission controls, staff only see the screens you allow.",
  },
  {
    q: "Can I manage multiple branches or franchises from one dashboard?",
    a: "Yes. Our Enterprise and Custom Franchise plans include central multi-branch management, centralized menu & tax controls, per-branch Z-Reports, and real-time cloud synchronization across unlimited outlets.",
  },
] as const;
