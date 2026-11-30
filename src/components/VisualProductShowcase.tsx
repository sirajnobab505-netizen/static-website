import Image from "next/image";
import Link from "next/link";
import {
  Boxes,
  Calculator,
  CalendarDays,
  Cloud,
  QrCode,
  TrendingUp,
  Users,
  UtensilsCrossed,
  WifiOff,
} from "lucide-react";

/* Reusable sleek desktop monitor frame matching studio product cards */
function MonitorFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-white px-2 py-1">
      <div className="relative w-full max-w-[205px] overflow-hidden rounded-lg border-[3.5px] border-slate-900 bg-white shadow-md">
        {children}
      </div>
      <div className="h-3.5 w-4 bg-gradient-to-b from-slate-700 to-slate-800" />
      <div className="h-1.5 w-14 rounded-full bg-slate-800 shadow-sm" />
    </div>
  );
}

/* 3. CDS (Customer Waiting Display) */
function CdsVisual() {
  return (
    <MonitorFrame>
      <div className="grid grid-cols-12 text-[6.5px]">
        <div className="col-span-3 bg-slate-900 p-1.5">
          <div className="mb-1.5 h-1.5 w-5 rounded bg-brand-500" />
          <div className="space-y-1">
            <div className="h-1 w-full rounded bg-slate-700" />
            <div className="h-1 w-3/4 rounded bg-slate-700" />
            <div className="h-1 w-full rounded bg-brand-500/70" />
          </div>
        </div>
        <div className="col-span-9 grid grid-cols-3 gap-1 p-1.5">
          <div>
            <div className="rounded bg-amber-500 py-0.5 text-center font-bold text-white">
              Prep
            </div>
            <div className="mt-1 space-y-1">
              {["#104", "#105"].map((n) => (
                <div
                  key={n}
                  className="rounded border border-slate-200 bg-slate-50 py-1 text-center font-extrabold text-slate-800"
                >
                  {n}
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="rounded bg-brand-500 py-0.5 text-center font-bold text-white">
              Ready
            </div>
            <div className="mt-1 space-y-1">
              {["#101", "#102"].map((n) => (
                <div
                  key={n}
                  className="rounded border border-brand-200 bg-brand-50 py-1 text-center font-extrabold text-brand-700"
                >
                  {n}
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="rounded bg-slate-800 py-0.5 text-center font-bold text-white">
              Done
            </div>
            <div className="mt-1 space-y-1">
              {["#098", "#099"].map((n) => (
                <div
                  key={n}
                  className="rounded border border-slate-200 bg-white py-1 text-center font-bold text-slate-500"
                >
                  {n}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MonitorFrame>
  );
}

/* 4. Online / Offline POS */
function OfflineOnlinePosVisual() {
  return (
    <div className="flex h-full w-full items-end justify-center gap-1.5 bg-white px-2 py-2">
      <div className="flex flex-col items-center">
        <div className="w-[140px] overflow-hidden rounded-lg border-[3.5px] border-slate-900 bg-slate-50 shadow-md">
          <div className="flex items-center justify-between bg-slate-900 px-1.5 py-0.5 text-[6px] font-bold text-white">
            <span>RestoraPOS</span>
            <span className="inline-flex items-center gap-0.5 text-brand-400">
              <Cloud className="h-2 w-2" /> Synced
            </span>
          </div>
          <div className="grid grid-cols-12 gap-1 p-1.5">
            <div className="col-span-7 grid grid-cols-2 gap-1">
              <div className="h-5 rounded bg-amber-100" />
              <div className="h-5 rounded bg-emerald-100" />
              <div className="h-5 rounded bg-rose-100" />
              <div className="h-5 rounded bg-sky-100" />
            </div>
            <div className="col-span-5 flex flex-col justify-between rounded border border-slate-200 bg-white p-1">
              <div className="space-y-0.5">
                <div className="h-1 w-full rounded bg-slate-200" />
                <div className="h-1 w-2/3 rounded bg-slate-200" />
              </div>
              <div className="rounded bg-brand-500 py-0.5 text-center text-[6px] font-bold text-white">
                ৳1,420
              </div>
            </div>
          </div>
        </div>
        <div className="h-2 w-5 bg-slate-300" />
        <div className="flex h-4 w-20 items-center justify-center rounded-b-lg rounded-t-sm border border-slate-200 bg-slate-100 shadow-sm">
          <div className="h-1 w-8 rounded-full bg-slate-400" />
        </div>
      </div>

      <div className="w-[48px] overflow-hidden rounded-xl border-2 border-slate-800 bg-white shadow-lg">
        <div className="flex items-center justify-center gap-0.5 bg-orange-500 py-0.5 text-[5.5px] font-bold text-white">
          <WifiOff className="h-2 w-2" /> Offline
        </div>
        <div className="space-y-1 p-1">
          <div className="grid grid-cols-2 gap-0.5">
            <div className="h-3.5 rounded bg-amber-100" />
            <div className="h-3.5 rounded bg-emerald-100" />
            <div className="h-3.5 rounded bg-rose-100" />
            <div className="h-3.5 rounded bg-sky-100" />
          </div>
          <div className="rounded bg-brand-500 py-0.5 text-center text-[5.5px] font-bold text-white">
            PAY
          </div>
        </div>
      </div>
    </div>
  );
}

/* 6. Inventory & BOM Management */
function InventoryVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-white">
      <MonitorFrame>
        <div className="grid grid-cols-12 p-1.5 text-[6px]">
          <div className="col-span-3 rounded bg-slate-900 p-1">
            <div className="h-1.5 w-4 rounded bg-brand-400" />
            <div className="mt-1 space-y-1">
              <div className="h-1 w-full rounded bg-slate-700" />
              <div className="h-1 w-3/4 rounded bg-slate-700" />
            </div>
          </div>
          <div className="col-span-9 space-y-1 pl-1.5">
            <div className="flex justify-between rounded bg-slate-100 px-1 py-0.5 font-bold text-slate-700">
              <span>Basmati Rice</span>
              <span className="text-brand-600">42 kg</span>
            </div>
            <div className="flex justify-between rounded bg-slate-50 px-1 py-0.5 text-slate-600">
              <span>Mutton Cuts</span>
              <span className="text-brand-600">18 kg</span>
            </div>
            <div className="flex justify-between rounded bg-rose-50 px-1 py-0.5 text-rose-700 font-bold">
              <span>Ghee (Low)</span>
              <span>2.5 kg</span>
            </div>
            <div className="flex justify-between rounded bg-slate-50 px-1 py-0.5 text-slate-600">
              <span>Naga Sauce</span>
              <span className="text-brand-600">12 btl</span>
            </div>
          </div>
        </div>
      </MonitorFrame>
      <div className="absolute bottom-2 left-3 flex h-9 w-9 items-center justify-center rounded-xl border border-amber-200 bg-amber-50 text-amber-600 shadow-md">
        <Boxes className="h-5 w-5" />
      </div>
    </div>
  );
}

/* 7. Advanced Accounting & NBR VAT */
function AccountingVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-white">
      <MonitorFrame>
        <div className="grid grid-cols-12 p-1.5 text-[6px]">
          <div className="col-span-3 rounded bg-emerald-950 p-1">
            <div className="h-1.5 w-4 rounded bg-brand-400" />
            <div className="mt-1 space-y-1">
              <div className="h-1 w-full rounded bg-emerald-800" />
              <div className="h-1 w-2/3 rounded bg-emerald-800" />
            </div>
          </div>
          <div className="col-span-9 space-y-1 pl-1.5">
            <div className="rounded bg-brand-50 px-1 py-0.5 font-extrabold text-brand-700">
              NBR Mushak-6.3 &amp; P&amp;L
            </div>
            <div className="flex justify-between px-1 text-slate-700">
              <span>Gross Sales</span>
              <span className="font-bold text-brand-600">৳1,42,850</span>
            </div>
            <div className="flex justify-between px-1 text-slate-500">
              <span>Expenses</span>
              <span>৳38,400</span>
            </div>
            <div className="flex justify-between rounded bg-slate-100 px-1 py-0.5 font-extrabold text-slate-900">
              <span>Net Profit</span>
              <span className="text-brand-600">৳1,04,450</span>
            </div>
          </div>
        </div>
      </MonitorFrame>
      <div className="absolute bottom-2 left-3 flex h-9 w-9 items-center justify-center rounded-xl border border-brand-200 bg-brand-500 text-white shadow-md">
        <Calculator className="h-4.5 w-4.5" />
      </div>
    </div>
  );
}

/* 8. HR and Payroll System */
function HrPayrollVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-white">
      <MonitorFrame>
        <div className="grid grid-cols-12 p-1.5 text-[6px]">
          <div className="col-span-3 rounded bg-slate-900 p-1">
            <div className="h-1.5 w-4 rounded bg-brand-400" />
            <div className="mt-1 space-y-1">
              <div className="h-1 w-full rounded bg-slate-700" />
              <div className="h-1 w-4/5 rounded bg-brand-500/60" />
            </div>
          </div>
          <div className="col-span-9 space-y-1 pl-1.5">
            <div className="font-bold text-slate-800">30-Day Roster &amp; Payroll</div>
            {[
              { name: "Chef Karim", badge: "Present" },
              { name: "Cashier Rafi", badge: "Shift A" },
              { name: "Waiter Hasan", badge: "Present" },
            ].map((s) => (
              <div
                key={s.name}
                className="flex items-center justify-between rounded bg-slate-50 px-1 py-0.5"
              >
                <span className="font-semibold text-slate-700">{s.name}</span>
                <span className="rounded bg-brand-100 px-1 font-bold text-brand-700">
                  {s.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </MonitorFrame>
      <div className="absolute bottom-2 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-brand-600 shadow-md">
        <Users className="h-4 w-4" />
      </div>
    </div>
  );
}

/* 9. Report Generating (BCG & Excel) */
function ReportsVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-white">
      <MonitorFrame>
        <div className="p-2">
          <div className="flex items-center justify-between text-[6px] font-bold text-slate-700">
            <span>10-Module Analytics</span>
            <span className="rounded bg-brand-100 px-1 text-brand-700">.XLSX</span>
          </div>
          <div className="mt-2 flex h-12 items-end gap-1.5 px-1">
            {[38, 52, 46, 68, 76, 92, 100].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className={`flex-1 rounded-t ${
                  i >= 5 ? "bg-brand-500" : "bg-brand-300"
                }`}
              />
            ))}
          </div>
        </div>
      </MonitorFrame>
      <div className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-xl border border-brand-200 bg-white text-brand-600 shadow-md">
        <TrendingUp className="h-4 w-4" />
      </div>
    </div>
  );
}

/* 10. Online Ordering System */
function OnlineOrderingVisual() {
  return (
    <MonitorFrame>
      <div className="bg-slate-900 px-2 py-1 text-[6px] font-bold text-white flex justify-between">
        <span>Grand Feast Online</span>
        <span className="text-brand-400">0% Fee</span>
      </div>
      <div className="grid grid-cols-12 gap-1 p-1.5 text-[6px]">
        <div className="col-span-8 grid grid-cols-2 gap-1">
          <div className="rounded bg-amber-100 p-1 text-center font-bold text-amber-900">
            Kacchi
          </div>
          <div className="rounded bg-rose-100 p-1 text-center font-bold text-rose-900">
            BBQ
          </div>
          <div className="rounded bg-emerald-100 p-1 text-center font-bold text-emerald-900">
            Tehari
          </div>
          <div className="rounded bg-sky-100 p-1 text-center font-bold text-sky-900">
            Drinks
          </div>
        </div>
        <div className="col-span-4 flex flex-col justify-between rounded border border-brand-200 bg-brand-50 p-1">
          <div className="font-bold text-brand-800">Cart (3)</div>
          <div className="rounded bg-brand-500 py-0.5 text-center font-bold text-white">
            Order
          </div>
        </div>
      </div>
    </MonitorFrame>
  );
}

/* 11. QR Digital Menu System */
function QrMenuVisual() {
  return (
    <div className="flex h-full w-full items-center justify-center gap-3 bg-white px-2">
      <div className="w-[62px] overflow-hidden rounded-2xl border-[3px] border-slate-900 bg-white shadow-lg">
        <div className="bg-brand-500 py-1 text-center text-[6px] font-bold text-white">
          QR Menu
        </div>
        <div className="space-y-1 p-1.5">
          <div className="h-4 rounded bg-amber-100" />
          <div className="h-4 rounded bg-emerald-100" />
          <div className="rounded bg-slate-900 py-0.5 text-center text-[5.5px] font-bold text-white">
            Table T-04
          </div>
        </div>
      </div>
      <div className="flex h-16 w-16 flex-col items-center justify-center rounded-xl border-2 border-slate-900 bg-white p-1.5 shadow-md">
        <QrCode className="h-11 w-11 text-slate-900" />
      </div>
    </div>
  );
}

/* 12. Food Waste Management */
function FoodWasteVisual() {
  return (
    <MonitorFrame>
      <div className="grid grid-cols-12 p-1.5 text-[6px]">
        <div className="col-span-5 space-y-1 pr-1">
          <div className="h-1.5 w-8 rounded bg-slate-300" />
          <div className="h-2 w-full rounded bg-slate-100" />
          <div className="h-2 w-full rounded bg-slate-100" />
          <div className="h-2 w-full rounded bg-rose-100" />
        </div>
        <div className="col-span-7 rounded-md bg-slate-900 p-1.5 text-white shadow">
          <div className="font-bold text-brand-400">Production &amp; Waste</div>
          <div className="mt-1 space-y-0.5 text-[5.5px] text-slate-300">
            <div>&bull; Recipe BOM List</div>
            <div>&bull; Batch Production</div>
            <div className="rounded bg-rose-500/20 px-1 font-bold text-rose-300">
              &bull; Spoilage &amp; Waste Log
            </div>
          </div>
        </div>
      </div>
    </MonitorFrame>
  );
}

/* 13. Table Reservation System */
function ReservationVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-white">
      <MonitorFrame>
        <div className="p-1.5 text-[6px]">
          <div className="flex items-center justify-between font-bold text-slate-800">
            <span>Floor &amp; Reservations</span>
            <CalendarDays className="h-3 w-3 text-brand-600" />
          </div>
          <div className="mt-1.5 grid grid-cols-4 gap-1">
            {[
              "bg-brand-100 text-brand-700",
              "bg-amber-100 text-amber-700",
              "bg-violet-100 text-violet-700",
              "bg-brand-100 text-brand-700",
              "bg-sky-100 text-sky-700",
              "bg-brand-100 text-brand-700",
              "bg-amber-100 text-amber-700",
              "bg-violet-100 text-violet-700",
            ].map((cls, i) => (
              <div
                key={i}
                className={`rounded py-1 text-center font-extrabold ${cls}`}
              >
                T{i + 1}
              </div>
            ))}
          </div>
        </div>
      </MonitorFrame>
      <div className="absolute bottom-2 left-3 flex h-8 w-8 items-center justify-center rounded-xl border border-brand-200 bg-brand-50 text-brand-600 shadow-md">
        <UtensilsCrossed className="h-4 w-4" />
      </div>
    </div>
  );
}

/* 14. Customer & Waiter Order Taking App */
function WaiterAppVisual() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-white">
      <div className="relative flex items-center justify-center">
        <div className="-rotate-6 w-[58px] overflow-hidden rounded-2xl border-[3px] border-slate-800 bg-white shadow-lg">
          <div className="bg-brand-500 py-1 text-center text-[5.5px] font-bold text-white">
            Waiter App
          </div>
          <div className="space-y-1 p-1.5 text-[5.5px]">
            <div className="rounded bg-slate-100 px-1 py-0.5 font-bold">T-04</div>
            <div className="rounded bg-brand-50 px-1 py-0.5 text-brand-700">2× Kacchi</div>
            <div className="rounded bg-brand-500 py-0.5 text-center font-bold text-white">
              Send KOT
            </div>
          </div>
        </div>
        <div className="-ml-3 mt-3 rotate-6 flex h-[86px] w-[56px] flex-col items-center justify-center rounded-2xl border-[3px] border-slate-900 bg-slate-950 text-white shadow-xl">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-500 text-xs font-extrabold">
            R
          </div>
          <span className="mt-1 text-[5.5px] font-bold text-brand-400">Flutter POS</span>
        </div>
      </div>
    </div>
  );
}

/* 15. Website & App Integration (Delivery Aggregators) */
function WebsiteAppVisual() {
  return (
    <div className="flex h-full w-full items-end justify-center gap-1.5 bg-white px-2 py-2.5">
      <div className="w-[132px] overflow-hidden rounded-xl border-[3.5px] border-slate-900 bg-white shadow-lg">
        <div className="flex items-center justify-between bg-slate-900 px-2 py-1 text-[5.5px] font-bold text-white">
          <span>Omnichannel Hub</span>
          <span className="text-brand-400">Live</span>
        </div>
        <div className="grid grid-cols-3 gap-1 p-1.5 text-[5.5px] font-bold">
          <div className="rounded bg-pink-50 p-1 text-center text-pink-700">Foodpanda</div>
          <div className="rounded bg-rose-50 p-1 text-center text-rose-700">Pathao</div>
          <div className="rounded bg-emerald-50 p-1 text-center text-emerald-700">WhatsApp</div>
        </div>
      </div>
      <div className="w-[46px] overflow-hidden rounded-xl border-2 border-slate-900 bg-white shadow-md">
        <div className="bg-brand-500 py-0.5 text-center text-[5px] font-bold text-white">
          Track
        </div>
        <div className="space-y-1 p-1">
          <div className="h-3 rounded bg-brand-100" />
          <div className="h-3 rounded bg-slate-100" />
          <div className="h-3 rounded bg-amber-100" />
        </div>
      </div>
    </div>
  );
}

type VisualKey =
  | "img-pos"
  | "img-kds"
  | "cds"
  | "offline"
  | "img-payment"
  | "inventory"
  | "accounting"
  | "hr"
  | "reports"
  | "online"
  | "qr"
  | "waste"
  | "reservation"
  | "waiter"
  | "omnichannel";

interface ShowcaseItem {
  title: string;
  subtitle: string;
  href: string;
  visual: VisualKey;
  src?: string;
  alt?: string;
}

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  // Row 1
  {
    title: "Cloud POS Billing",
    subtitle: "80mm/58mm & NBR Mushak-6.3",
    href: "/modules/restaurant-pos-billing",
    visual: "img-pos",
    src: "/images/showcase/cloud-pos-billing.jpg",
    alt: "RestoraPOS ERP Cloud POS Billing Terminal and Mobile Handheld POS",
  },
  {
    title: "KDS System",
    subtitle: "5-Station Go WebSocket Kitchen",
    href: "/modules/kitchen-kds-cds",
    visual: "img-kds",
    src: "/images/showcase/kds-system.jpg",
    alt: "RestoraPOS ERP Kitchen Display System KDS Monitor",
  },
  {
    title: "CDS (Customer Waiting Display)",
    subtitle: "Live Preparing & Ready Queue",
    href: "/modules/kitchen-kds-cds",
    visual: "cds",
  },
  {
    title: "Online/Offline POS",
    subtitle: "Flutter Drift/SQLite Auto-Sync",
    href: "/modules/restaurant-pos-billing",
    visual: "offline",
  },
  {
    title: "Multiple Payment System",
    subtitle: "bKash, Nagad, SSLCommerz & EDC",
    href: "/modules/reports-bcg-nbr-finance",
    visual: "img-payment",
    src: "/images/showcase/multiple-payment-system.jpg",
    alt: "RestoraPOS ERP Multiple Payment System Terminal",
  },
  // Row 2
  {
    title: "Inventory Management",
    subtitle: "Recipe BOM & Low-Stock Alerts",
    href: "/modules/inventory-bom-purchasing",
    visual: "inventory",
  },
  {
    title: "Advanced Accounting System",
    subtitle: "Daily P&L, Mushak-6.3 & বাকি খাতা",
    href: "/modules/reports-bcg-nbr-finance",
    visual: "accounting",
  },
  {
    title: "HR and Payroll System",
    subtitle: "30-Day Attendance & 5×17 RBAC",
    href: "/modules/hrm-crm-rbac-saas",
    visual: "hr",
  },
  {
    title: "Report Generating",
    subtitle: "10 Reports, BCG Matrix & Excel",
    href: "/modules/reports-bcg-nbr-finance",
    visual: "reports",
  },
  {
    title: "Online Ordering System",
    subtitle: "0%-Fee Next.js Menu & Tracker",
    href: "/modules/online-ordering-qr-menu",
    visual: "online",
  },
  // Row 3
  {
    title: "QR Digital Menu System",
    subtitle: "Instant Table Scan-to-Order",
    href: "/modules/online-ordering-qr-menu",
    visual: "qr",
  },
  {
    title: "Food Waste Management",
    subtitle: "Spoilage Log & Batch Production",
    href: "/modules/inventory-bom-purchasing",
    visual: "waste",
  },
  {
    title: "Table Reservation System",
    subtitle: "Visual Floor Zones & Bookings",
    href: "/modules/restaurant-pos-billing",
    visual: "reservation",
  },
  {
    title: "Customer & Waiter App",
    subtitle: "Flutter PIN Login & Table KOT",
    href: "/modules/hrm-crm-rbac-saas",
    visual: "waiter",
  },
  {
    title: "Website & App Integration",
    subtitle: "Foodpanda, Pathao & WhatsApp",
    href: "/modules/online-ordering-qr-menu",
    visual: "omnichannel",
  },
];

function renderVisual(item: ShowcaseItem) {
  if (item.src) {
    return (
      <Image
        src={item.src}
        alt={item.alt ?? item.title}
        fill
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
        className="object-contain p-1 transition duration-300 group-hover:scale-105"
      />
    );
  }

  switch (item.visual) {
    case "cds":
      return <CdsVisual />;
    case "offline":
      return <OfflineOnlinePosVisual />;
    case "inventory":
      return <InventoryVisual />;
    case "accounting":
      return <AccountingVisual />;
    case "hr":
      return <HrPayrollVisual />;
    case "reports":
      return <ReportsVisual />;
    case "online":
      return <OnlineOrderingVisual />;
    case "qr":
      return <QrMenuVisual />;
    case "waste":
      return <FoodWasteVisual />;
    case "reservation":
      return <ReservationVisual />;
    case "waiter":
      return <WaiterAppVisual />;
    case "omnichannel":
      return <WebsiteAppVisual />;
    default:
      return null;
  }
}

export function VisualProductShowcase() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-brand-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
            15 Crucial ERP Features
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Crucial Features of RestoraPOS ERP
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Every counter, kitchen, accounting, HR, QR, and delivery screen built into one unified platform — click any card to explore.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {SHOWCASE_ITEMS.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group flex flex-col items-center rounded-2xl border border-slate-100 bg-white p-4 text-center shadow-soft transition duration-200 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-xl"
            >
              <div className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-xl bg-white">
                <div className="relative flex h-full w-full items-center justify-center transition duration-300 group-hover:scale-105">
                  {renderVisual(item)}
                </div>
              </div>

              <h3 className="mt-3.5 text-sm font-extrabold leading-snug text-slate-900 group-hover:text-brand-600 sm:text-[15px]">
                {item.title}
              </h3>
              <p className="mt-1 text-[11px] font-medium text-slate-500">
                {item.subtitle}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
