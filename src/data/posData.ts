export interface CoreModule {
  slug: string;
  packageName: string;
  category: "Automation" | "Dynamism" | "Enrichment";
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
    category: "Dynamism",
    title: "Restaurant POS & Floor Operations",
    shortTitle: "POS Billing & Floor",
    tagline: "Sub-second offline-first billing with visual floor plans & anti-fraud audit",
    description:
      "Handle Dine-in, Takeaway, and Delivery orders from Web, Windows Desktop, Android Tablet, or Mobile. Built with Drift/SQLite offline persistence and real-time Go WebSocket sync so billing never stops even if the internet drops.",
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
          "Flutter POS terminals run locally on Drift/SQLite and automatically sync to PostgreSQL & Supabase Realtime once reconnected.",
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
      { label: "Checkout Speed", value: "< 3 sec" },
      { label: "Offline Uptime", value: "100%" },
      { label: "Receipt Formats", value: "4 Templates" },
    ],
  },
  {
    slug: "kitchen-kds-cds",
    packageName: "@restorapos/module-kitchen-kds",
    category: "Automation",
    title: "Kitchen Display (KDS), CDS & KOT Routing",
    shortTitle: "Kitchen KDS & KOT",
    tagline: "Zero lost tickets with station-routed KDS screens, audio alerts & live prep timers",
    description:
      "Eliminate paper chaos between waiters and chefs. Route every order item automatically to Main Kitchen, Grill, Bar, Dessert, or Fry stations via Go WebSockets, complete with Customer Display System (CDS) and KOT thermal fallback.",
    iconName: "ChefHat",
    highlights: [
      "5 dedicated kitchen station queues: Main Kitchen, Grill, Bar, Dessert & Fry",
      "Real-time WebSocket ticket broadcast with audio alerts and 1-tap bump to Ready",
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
      { label: "Ticket Latency", value: "< 80ms" },
      { label: "Order Accuracy", value: "99.4%" },
    ],
  },
  {
    slug: "inventory-bom-purchasing",
    packageName: "@restorapos/module-inventory-bom",
    category: "Automation",
    title: "Inventory, Recipe BOM & Supplier Purchasing",
    shortTitle: "Inventory & BOM",
    tagline: "Control food cost to the gram with automated Bill of Materials deduction",
    description:
      "Connect every menu dish to its exact raw material recipe (BOM). Whenever an item is sold or produced, RestoraPOS ERP automatically deducts stock, triggers low-stock alerts, and updates supplier purchase payables.",
    iconName: "Boxes",
    highlights: [
      "Recipe Bill of Materials (BOM) linking dishes to exact ingredient weights and costs",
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
      { label: "Food Waste Reduction", value: "Up to 22%" },
      { label: "Stock Tracking", value: "Gram-Level" },
      { label: "Alert Trigger", value: "Real-Time" },
    ],
  },
  {
    slug: "online-ordering-qr-menu",
    packageName: "@restorapos/module-omnichannel",
    category: "Enrichment",
    title: "Online Ordering, QR Table Menu & Delivery Sync",
    shortTitle: "Online & QR Ordering",
    tagline: "Commission-free direct ordering + Foodpanda, Pathao Food & WhatsApp integration",
    description:
      "Launch your own branded Next.js online ordering storefront with live order tracking, table QR self-ordering, and online table reservations — while tracking net revenue across Foodpanda, Pathao Food, and HungryNaki.",
    iconName: "QrCode",
    highlights: [
      "Branded SEO-friendly Next.js online menu with search, dietary/Halal tags, cart & checkout",
      "Table QR self-ordering that fires orders directly into POS & KDS without waiter bottlenecks",
      "Live customer order tracking page synced in real time via Supabase",
      "Delivery aggregator commission tracker for Foodpanda (28%), Pathao Food (25%) & HungryNaki (20%)",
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
    category: "Dynamism",
    title: "10-Module Analytics, BCG Matrix & NBR VAT",
    shortTitle: "Reports & NBR VAT",
    tagline: "Executive KPIs, BCG Menu Engineering, Due Register (বাকি খাতা) & Mushak-6.3",
    description:
      "Make data-backed decisions with 10 specialized restaurant reports, one-click Excel (.xlsx) export, daily Income & Expense P&L, and full Bangladesh NBR Mushak-6.3 VAT & BIN compliance.",
    iconName: "BarChart3",
    highlights: [
      "10 built-in reports: Sales Summary, BCG Menu Matrix, Waste, Food Margin, Due Register (বাকি খাতা), Waiter Performance, Purchase, Complimentary, Discounts Audit & Category Sales",
      "BCG Menu Profitability Matrix classifying dishes into Stars, Plowhorses, Puzzles & Dogs",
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
    category: "Enrichment",
    title: "HRM, VIP Loyalty CRM, RBAC & Multi-Tenant",
    shortTitle: "HRM, CRM & Multi-Branch",
    tagline: "Manage staff attendance, VIP loyalty, 17 granular permissions & unlimited branches",
    description:
      "Scale effortlessly from a single cafe to a nationwide franchise. Manage 30-day staff attendance and payroll, reward VIP diners with loyalty points, enforce 5-role × 17-permission RBAC, and provision branches from one Super Admin hub.",
    iconName: "Users",
    highlights: [
      "30-day staff attendance tracking, shift rosters, and payroll calculation",
      "VIP Customer CRM with loyalty points, lifetime spend tracking & redemption at checkout",
      "Granular RBAC across 5 roles (Admin, Manager, Cashier, Waiter, Chef) × 17 permissions with screen masking",
      "Bilingual English & Bangla (বাংলা) UI toggle plus Multi-Tenant SaaS Admin for franchises",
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
    desc: "Drift/SQLite local database keeps Flutter terminals running smoothly without internet and auto-syncs to cloud.",
    tag: "Zero Downtime",
  },
  {
    title: "Visual Drag-and-Drop Floor Plan",
    desc: "Manage dining zones and tables with 5 live statuses: Vacant, Occupied, Reserved, Billing, and Cleaning.",
    tag: "Dine-In",
  },
  {
    title: "Station-Routed KDS & Audio Alerts",
    desc: "Auto-route tickets to Main Kitchen, Grill, Bar, Dessert & Fry stations via real-time Go WebSockets.",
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
    title: "Recipe BOM & Kitchen Waste Log",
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
  { name: "BCG Menu Matrix", desc: "Profitability vs. popularity quadrant analysis for menu engineering" },
  { name: "Waste & Spoilage", desc: "Tracked kitchen waste cost by ingredient, reason & shift" },
  { name: "Food Margin Report", desc: "Recipe BOM cost vs. selling price margin per dish" },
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
    tech: "Next.js App Router + TypeScript + Tailwind",
    detail: "SEO-ready customer ordering portal, QR menu, live order tracker, and full browser-based Web POS ERP.",
  },
  {
    layer: "Real-Time Core API & Hub",
    tech: "Go 1.22 + Gorilla WebSocket + JWT",
    detail: "Ultra-low-latency REST API & WebSocket event hub broadcasting orders, KDS bumps, and table changes.",
  },
  {
    layer: "Desktop, Tablet & Mobile POS",
    tech: "Flutter 3 + Drift/SQLite Offline DB",
    detail: "Native Windows, Android, and Web POS/KDS/Waiter apps that work 100% offline with automatic cloud sync.",
  },
  {
    layer: "Cloud Database & Multi-Tenant",
    tech: "PostgreSQL 16 + Supabase Realtime",
    detail: "15 relational POS tables + RLS-secured real-time cloud tables for multi-branch & SaaS tenant isolation.",
  },
] as const;

export const INTEGRATIONS = [
  { name: "bKash", category: "MFS & TrxID Verify", badge: "Bangladesh" },
  { name: "Nagad", category: "MFS & TrxID Verify", badge: "Bangladesh" },
  { name: "Rocket", category: "MFS & TrxID Verify", badge: "Bangladesh" },
  { name: "SSLCommerz", category: "Online Payment Gateway", badge: "Cards & MFS" },
  { name: "Foodpanda", category: "28% Commission Tracker", badge: "Delivery" },
  { name: "Pathao Food", category: "25% Commission Tracker", badge: "Delivery" },
  { name: "HungryNaki", category: "20% Commission Tracker", badge: "Delivery" },
  { name: "NBR Mushak-6.3", category: "VAT & BIN Compliance", badge: "Tax Ready" },
  { name: "WhatsApp", category: "Orders & Digital Receipts", badge: "Messaging" },
  { name: "City Bank POS", category: "EDC Card Terminal", badge: "Banking" },
  { name: "BRAC SkyPOS", category: "Card Settlement", badge: "Banking" },
  { name: "Thermal 80/58mm", category: "ESC/POS Receipt & KOT", badge: "Hardware" },
] as const;

export const BUSINESS_SOLUTIONS: BusinessSolution[] = [
  {
    slug: "fine-dining",
    name: "Fine Dining Restaurant",
    badge: "Table Service",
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
    shortDesc: "Track Foodpanda, Pathao Food & HungryNaki commissions alongside direct online ordering.",
    heroSubtitle: "Maximize delivery profit margins with centralized KDS, aggregator commission tracking, and recipe BOM.",
    challenges: [
      "Hidden profit loss from 20%–28% delivery app commissions",
      "Managing multiple virtual brands from one kitchen",
      "High ingredient wastage without recipe-level stock deduction",
    ],
    recommendedModules: ["online-ordering-qr-menu", "kitchen-kds-cds", "inventory-bom-purchasing"],
    keyBenefits: [
      { title: "Net Aggregator Revenue", detail: "Automatically calculate net payout after Foodpanda (28%), Pathao Food (25%), and HungryNaki (20%) commissions." },
      { title: "Zero-Commission Direct Store", detail: "Convert repeat buyers to your own Next.js ordering portal with live order tracking." },
      { title: "Gram-Level Recipe BOM", detail: "Auto-deduct packaging and raw ingredients on every delivery order." },
    ],
  },
  {
    slug: "quick-service-restaurant",
    name: "Quick Service (QSR)",
    badge: "Fast Counter",
    shortDesc: "Sub-3-second counter billing, Customer Display System (CDS), and offline-first speed.",
    heroSubtitle: "Clear queues faster with 1-tap combo modifiers, CDS customer screens, and instant bKash/Nagad verification.",
    challenges: [
      "Long counter queues during lunch and evening rush",
      "Billing halts whenever broadband internet fluctuates",
      "Cashier void fraud or unrecorded discounts",
    ],
    recommendedModules: ["restaurant-pos-billing", "kitchen-kds-cds", "reports-bcg-nbr-finance"],
    keyBenefits: [
      { title: "100% Offline-First POS", detail: "Flutter + Drift SQLite keeps counter billing running even with zero internet." },
      { title: "Customer Display System", detail: "Show guests live items, totals, and QR payment codes to build trust and speed up checkout." },
      { title: "Manager PIN Anti-Fraud", detail: "Lock voids and refunds behind Manager PIN approval with full audit logs." },
    ],
  },
  {
    slug: "cafe-coffee-shop",
    name: "Cafe & Coffee Shop",
    badge: "Modifiers & Loyalty",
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
    shortDesc: "Recipe BOM batch production, raw material stock alerts, wastage logs & fast counter POS.",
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
      { title: "Consolidated Excel Exports", detail: "Compare BCG Menu Matrix, food margins, and Z-Reports across all branches in 1 click." },
    ],
  },
  {
    slug: "biryani-kacchi-house",
    name: "Biryani & Kacchi House",
    badge: "High-Throughput",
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
    priceMonthlyBDT: 2499,
    priceAnnualBDT: 1999,
    priceMonthlyUSD: 39,
    priceAnnualUSD: 31,
    ctaLabel: "Start 14-Day Free Trial",
    highlights: [
      "1 Outlet & 2 POS Terminals (Web + Flutter)",
      "Offline-First Drift/SQLite Billing & Auto Sync",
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
    priceMonthlyBDT: 4499,
    priceAnnualBDT: 3599,
    priceMonthlyUSD: 69,
    priceAnnualUSD: 55,
    ctaLabel: "Start 14-Day Free Trial",
    highlights: [
      "Everything in Starter, plus:",
      "Visual Floor Plan (Zones, Shift & Merge Tables)",
      "5-Station Kitchen Display System (KDS) & CDS",
      "Recipe BOM Inventory, Purchasing & Waste Logs",
      "QR Table Ordering & Branded Online Storefront",
      "Foodpanda, Pathao Food & HungryNaki Commission Tracker",
      "All 10 Analytics Reports + BCG Matrix + Excel Export",
      "Anti-Fraud Manager PIN Void Audit & Due Register (বাকি খাতা)",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    subtitle: "Full ERP power for multi-branch restaurants & dining groups.",
    priceMonthlyBDT: 7999,
    priceAnnualBDT: 6399,
    priceMonthlyUSD: 119,
    priceAnnualUSD: 95,
    ctaLabel: "Book Enterprise Demo",
    highlights: [
      "Everything in Pro, plus:",
      "Up to 5 Outlets with Centralized Cloud Sync",
      "30-Day Staff HRM Attendance & Payroll Module",
      "VIP Customer Loyalty CRM & WhatsApp Receipts",
      "SSLCommerz & Bank EDC POS Integration",
      "Granular RBAC (5 Roles × 17 Permissions + Masking)",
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
      "Unlimited Outlets & Multi-Tenant Super Admin",
      "Dedicated Go WebSocket + PostgreSQL 16 Cluster",
      "Custom ERP / Accounting / Hardware Integrations",
      "White-Label Branded Web & Flutter POS Apps",
      "SLA-Backed 99.95% Uptime & On-Site Training",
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
  { category: "POS & Floor", feature: "Web POS + Flutter Offline-First App", starter: true, pro: true, enterprise: true, custom: true },
  { category: "POS & Floor", feature: "Visual Drag-and-Drop Floor Plan & Merge", starter: false, pro: true, enterprise: true, custom: true },
  { category: "POS & Floor", feature: "Split-Bill & Manager PIN Void Audit", starter: true, pro: true, enterprise: true, custom: true },
  { category: "POS & Floor", feature: "NBR Mushak-6.3 VAT & QR Brand Receipts", starter: true, pro: true, enterprise: true, custom: true },
  { category: "Kitchen", feature: "5-Station KDS (Kitchen/Grill/Bar/Dessert/Fry)", starter: false, pro: true, enterprise: true, custom: true },
  { category: "Kitchen", feature: "Customer Display System (CDS)", starter: false, pro: true, enterprise: true, custom: true },
  { category: "Kitchen", feature: "Kitchen Waste & Spoilage Audit Log", starter: false, pro: true, enterprise: true, custom: true },
  { category: "Inventory", feature: "Raw Material Stock & Low-Stock Alerts", starter: "Basic", pro: true, enterprise: true, custom: true },
  { category: "Inventory", feature: "Recipe BOM Production & Supplier Payables", starter: false, pro: true, enterprise: true, custom: true },
  { category: "Omnichannel", feature: "Branded Next.js Online Ordering & Live Tracker", starter: false, pro: true, enterprise: true, custom: true },
  { category: "Omnichannel", feature: "QR Table Self-Ordering & Reservations", starter: false, pro: true, enterprise: true, custom: true },
  { category: "Omnichannel", feature: "Foodpanda / Pathao / HungryNaki Net Tracker", starter: false, pro: true, enterprise: true, custom: true },
  { category: "Omnichannel", feature: "WhatsApp Orders & Digital Receipt Alerts", starter: false, pro: false, enterprise: true, custom: true },
  { category: "Finance", feature: "10-Module Reports + BCG Matrix + Excel Export", starter: "3 Reports", pro: "All 10", enterprise: "All 10", custom: "Custom BI" },
  { category: "Finance", feature: "Due Register (বাকি খাতা) & Daily P&L Ledger", starter: false, pro: true, enterprise: true, custom: true },
  { category: "Finance", feature: "bKash / Nagad / Rocket / SSLCommerz", starter: "Manual", pro: "TrxID Verify", enterprise: "Full Gateway", custom: "Full Gateway" },
  { category: "Enterprise", feature: "30-Day Staff HRM Attendance & VIP CRM", starter: false, pro: false, enterprise: true, custom: true },
  { category: "Enterprise", feature: "Granular RBAC (5 Roles × 17 Permissions)", starter: "Basic", pro: true, enterprise: true, custom: true },
  { category: "Enterprise", feature: "Multi-Branch Outlets Included", starter: "1 Outlet", pro: "1 Outlet", enterprise: "Up to 5", custom: "Unlimited" },
];

export const TESTIMONIALS = [
  {
    quote:
      "During Friday Kacchi rush our internet dropped for 40 minutes, and RestoraPOS ERP didn't miss a single bill. The Flutter offline sync pushed all 94 invoices to the cloud automatically the second Wi-Fi came back.",
    author: "Tanvir Ahmed",
    role: "Managing Partner",
    restaurant: "Grand Feast Fine Dining, Banani",
    metric: "Zero downtime during peak rush",
  },
  {
    quote:
      "The BCG Menu Matrix and Foodpanda/Pathao commission report immediately showed us which combo items were losing money on delivery. Within 30 days we adjusted 6 recipes and lifted net margin by 14%.",
    author: "Nusrat Jahan",
    role: "Founder",
    restaurant: "Saffron Cloud Kitchen, Dhanmondi",
    metric: "+14% delivery net margin",
  },
  {
    quote:
      "Our chefs love the 5-station KDS and Bangla kitchen notes, and our accountant saves hours every week with built-in NBR Mushak-6.3 receipts and 1-click Excel exports.",
    author: "Kamrul Hasan",
    role: "Operations Director",
    restaurant: "Spice Courtyard Group (4 Branches)",
    metric: "38% faster kitchen ticket time",
  },
] as const;

export const FAQS = [
  {
    q: "Does RestoraPOS ERP work if my restaurant internet goes down?",
    a: "Yes. Our Flutter Desktop, Tablet, and Mobile POS terminals use a local Drift/SQLite offline database. You can keep taking Dine-in, Takeaway, and Delivery orders and printing thermal receipts with zero internet. Once connectivity returns, every invoice automatically syncs to PostgreSQL and Supabase Realtime.",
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
    a: "The Omnichannel module records delivery aggregator orders with their respective commission rates (e.g., Foodpanda 28%, Pathao Food 25%, HungryNaki 20%), rider tracking, and real-time net payout calculations so you always know your true delivery profit.",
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
    a: "Every void, refund, or manual discount requires a Manager PIN and is permanently recorded in the Void Audit Log. Combined with 5-role × 17-permission RBAC and screen masking, staff only see what their role permits.",
  },
  {
    q: "Can I manage multiple branches or franchises from one dashboard?",
    a: "Yes. Our Enterprise and Custom Franchise plans include Multi-Tenant Super Admin management, centralized menu & tax controls, per-branch Z-Reports, and real-time cloud synchronization across unlimited outlets.",
  },
] as const;
