import { useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  Clock,
  ExternalLink,
  FileText,
  Globe,
  HelpCircle,
  PackageCheck,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Truck,
} from 'lucide-react';

export type PolicyRoute = '/shipping-delivery' | '/returns-exchanges' | '/faqs';

interface PolicyPagesProps {
  route: PolicyRoute;
  onNavigate: (path: string) => void;
  onOpenContact: () => void;
  onOpenTracking: () => void;
}

const PDF_FILES: Record<PolicyRoute, { url: string; label: string; filename: string }> = {
  '/shipping-delivery': {
    url: '/assets/aistudio/DFORD_Shipping_Delivery_Policy__1__bc3d9e7c.pdf',
    label: 'View Full Shipping & Delivery Policy (PDF)',
    filename: 'DFORD_Shipping_Delivery_Policy.pdf',
  },
  '/returns-exchanges': {
    url: '/assets/aistudio/DFORD_Return_Exchange_Policy__1__628c4153.pdf',
    label: 'View Full Returns & Exchanges Policy (PDF)',
    filename: 'DFORD_Return_Exchange_Policy.pdf',
  },
  '/faqs': {
    url: '/assets/aistudio/DFORD_FAQ__1__9248c355.pdf',
    label: 'View Full FAQ (PDF)',
    filename: 'DFORD_FAQ.pdf',
  },
};

const FAQ_ITEMS = [
  {
    q: 'What is DFORD and how does dropshipping work?',
    a: 'DFORD is an online dropshipping store powered by vetted AliExpress suppliers. We do not hold physical inventory in our own warehouse—when you place an order, we purchase the item from our AliExpress supplier, who packs and ships it directly from their warehouse (usually in China) to your door.',
  },
  {
    q: 'How long does shipping take and how do I track my order?',
    a: 'Standard international shipping from our AliExpress suppliers typically takes 15–35 business days (or 10–20 business days when priority options are available). Once shipped, we email your tracking number; please allow 3–7 days for economy carrier tracking events to appear on 17TRACK, ParcelApp, or your local postal site.',
  },
  {
    q: 'Are all products brand new and how do you ensure quality?',
    a: 'Yes. Every item is brand new in original packaging directly from high-rated AliExpress stores with proven fulfillment history. Slight variations in finish or tone can occasionally occur due to lighting and screen calibration, and we assist directly if an item arrives defective.',
  },
  {
    q: 'Can I change, cancel, or return my order?',
    a: 'Order changes or cancellations are only possible within a few hours before the AliExpress supplier ships your package. Due to international dropshipping logistics, change-of-mind returns or direct size/color exchanges are generally not accepted—however, damaged, defective, wrong, or lost items are covered within 7 days of delivery.',
  },
  {
    q: 'Who handles customs duties, import taxes, and support?',
    a: 'Any applicable customs duties, VAT, GST, or import taxes are determined by your country and are the buyer’s responsibility. For any order question or issue, reach out to DFORD support with your order number (and photos if applicable); our team responds within 24–48 business hours.',
  },
];

export function PolicyPages({
  route,
  onNavigate,
  onOpenContact,
  onOpenTracking,
}: PolicyPagesProps) {
  const [showInlinePdf, setShowInlinePdf] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const pdf = PDF_FILES[route];

  return (
    <main className="min-h-[calc(100vh-140px)] bg-[#090A0B] text-zinc-100">
      {/* Subtle metallic ambient horizon */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-px w-full bg-gradient-to-r from-transparent via-zinc-500/40 to-transparent"
      />

      <div className="mx-auto max-w-5xl px-3 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-14">
        {/* Breadcrumb & Policy Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/90 pb-4 sm:gap-4 sm:pb-5">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Storefront</span>
          </button>

          <nav aria-label="Help policies" className="flex flex-wrap items-center gap-2">
            {(
              [
                { path: '/shipping-delivery', label: 'Shipping & Delivery' },
                { path: '/returns-exchanges', label: 'Returns & Exchanges' },
                { path: '/faqs', label: 'FAQs' },
              ] as const
            ).map((tab) => {
              const active = route === tab.path;
              return (
                <button
                  key={tab.path}
                  type="button"
                  onClick={() => {
                    setShowInlinePdf(false);
                    onNavigate(tab.path);
                  }}
                  className={`rounded-md px-2.5 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap sm:px-3 sm:text-xs ${
                    active
                      ? 'bg-zinc-100 text-zinc-950'
                      : 'border border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:border-zinc-600 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Disclosure Note */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-zinc-900/60 px-3.5 py-2.5 text-[11px] text-zinc-300 sm:mt-6 sm:px-4 sm:py-3 sm:text-xs">
          <span className="font-medium text-zinc-200">
            DFORD is a Dropshipping store. Products are supplied by AliExpress.
          </span>
          <span className="text-zinc-500">Transparent Policy Center · 2026</span>
        </div>

        {/* PAGE 1: SHIPPING & DELIVERY */}
        {route === '/shipping-delivery' && (
          <section className="mt-6 sm:mt-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400 sm:text-[11px]">
              Here to Help · Global Logistics
            </p>
            <h1 className="mt-2 font-display text-3xl font-medium tracking-tight text-white sm:text-5xl">
              Shipping &amp; Delivery Policy
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:mt-4 sm:text-base">
              DFORD is a dropshipping store—we do not keep physical inventory in a local warehouse.
              When you place an order, we purchase your product directly from our vetted AliExpress
              supplier (usually shipping from China), and standard international delivery takes{' '}
              <strong className="font-semibold text-white">15–35 business days</strong>.
            </p>

            {/* Primary PDF CTA + Inline Preview */}
            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
              <a
                href={pdf.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-b from-zinc-100 to-zinc-300 px-4 py-2.5 text-xs font-semibold text-zinc-950 shadow-[0_8px_24px_rgba(255,255,255,0.12)] transition-all hover:from-white hover:to-zinc-200 sm:min-h-[48px] sm:gap-2.5 sm:px-6 sm:py-3 sm:text-sm"
              >
                <FileText className="h-4 w-4 shrink-0" />
                <span>{pdf.label}</span>
                <ExternalLink className="h-4 w-4 shrink-0" />
              </a>

              <button
                type="button"
                onClick={() => setShowInlinePdf((v) => !v)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white sm:min-h-[48px] sm:px-5 sm:py-3"
              >
                <span>{showInlinePdf ? 'Hide Document Preview' : 'Preview PDF Inside Page'}</span>
              </button>
            </div>

            {showInlinePdf && (
              <div className="mt-6 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
                <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2.5 text-xs text-zinc-400">
                  <span className="truncate">{pdf.filename}</span>
                  <a
                    href={pdf.url}
                    download={pdf.filename}
                    className="shrink-0 font-semibold text-zinc-200 underline underline-offset-4 hover:text-white"
                  >
                    Download PDF
                  </a>
                </div>
                <iframe
                  src={pdf.url}
                  title="DFORD Shipping & Delivery Policy PDF"
                  className="h-[380px] w-full bg-zinc-900 sm:h-[560px]"
                />
              </div>
            )}

            {/* Policy Summary Grid */}
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-zinc-800 bg-[#111315] p-6">
                <div className="flex items-center gap-2.5 text-zinc-100">
                  <Clock className="h-4 w-4 text-zinc-400" />
                  <h2 className="text-sm font-semibold uppercase tracking-[0.1em]">
                    Estimated Delivery Windows
                  </h2>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
                  <li>
                    <strong className="text-white">Standard Shipping:</strong> 15–35 business days
                    worldwide from supplier warehouse.
                  </li>
                  <li>
                    <strong className="text-white">Priority / Faster Options:</strong> 10–20 business
                    days where available at checkout.
                  </li>
                  <li className="text-xs text-zinc-400">
                    Timelines may vary with local customs clearance, peak holidays, or regional postal
                    speed.
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-[#111315] p-4 sm:p-6">
                <div className="flex items-center gap-2.5 text-zinc-100">
                  <Truck className="h-4 w-4 text-zinc-400" />
                  <h2 className="text-xs font-semibold uppercase tracking-[0.1em] sm:text-sm">
                    Order Tracking &amp; Dispatch
                  </h2>
                </div>
                <ul className="mt-3 space-y-2 text-xs text-zinc-300 sm:mt-4 sm:space-y-2.5 sm:text-sm">
                  <li>
                    Tracking numbers are emailed within a few days once the AliExpress supplier ships.
                  </li>
                  <li>
                    Track shipments on 17TRACK, ParcelApp, the carrier website, or your local post.
                  </li>
                  <li className="text-xs text-zinc-400">
                    Note: Initial tracking updates typically take 3–7 days to appear after dispatch.
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-[#111315] p-4 sm:p-6">
                <div className="flex items-center gap-2.5 text-zinc-100">
                  <Globe className="h-4 w-4 text-zinc-400" />
                  <h2 className="text-xs font-semibold uppercase tracking-[0.1em] sm:text-sm">
                    Customs, Duties &amp; Taxes
                  </h2>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-zinc-300 sm:mt-4 sm:text-sm">
                  Import duties, VAT, GST, or customs clearance fees depend on your destination
                  country and are the buyer’s responsibility. DFORD cannot predict or refund customs
                  assessments.
                </p>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-[#111315] p-4 sm:p-6">
                <div className="flex items-center gap-2.5 text-zinc-100">
                  <ShieldAlert className="h-4 w-4 text-zinc-400" />
                  <h2 className="text-xs font-semibold uppercase tracking-[0.1em] sm:text-sm">
                    Address Accuracy
                  </h2>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-zinc-300 sm:mt-4 sm:text-sm">
                  Please verify your full name, phone number, street address, and postal code before
                  confirming checkout. Packages undeliverable due to incomplete addresses may not be
                  recoverable.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* PAGE 2: RETURNS & EXCHANGES */}
        {route === '/returns-exchanges' && (
          <section className="mt-6 sm:mt-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400 sm:text-[11px]">
              Here to Help · Buyer Protection
            </p>
            <h1 className="mt-2 font-display text-3xl font-medium tracking-tight text-white sm:text-5xl">
              Returns &amp; Exchanges Policy
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:mt-4 sm:text-base">
              Because DFORD operates international dropshipping directly from AliExpress suppliers,
              change-of-mind returns and direct size/color exchanges are limited. However,{' '}
              <strong className="font-semibold text-white">
                damaged, defective, wrong, or lost-in-transit items are fully covered
              </strong>{' '}
              when reported within 7 days of delivery.
            </p>

            {/* Primary PDF CTA + Inline Preview */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3">
              <a
                href={pdf.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-lg bg-gradient-to-b from-zinc-100 to-zinc-300 px-5 py-2.5 text-xs font-semibold text-zinc-950 shadow-[0_8px_24px_rgba(255,255,255,0.12)] transition-all hover:from-white hover:to-zinc-200 sm:min-h-[48px] sm:w-auto sm:px-6 sm:py-3 sm:text-sm"
              >
                <FileText className="h-4 w-4 shrink-0" />
                <span>{pdf.label}</span>
                <ExternalLink className="h-4 w-4 shrink-0" />
              </a>

              <button
                type="button"
                onClick={() => setShowInlinePdf((v) => !v)}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-5 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white sm:min-h-[48px] sm:w-auto sm:py-3"
              >
                <span>{showInlinePdf ? 'Hide Document Preview' : 'Preview PDF Inside Page'}</span>
              </button>
            </div>

            {showInlinePdf && (
              <div className="mt-5 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 sm:mt-6">
                <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2.5 text-xs text-zinc-400">
                  <span className="truncate pr-2">{pdf.filename}</span>
                  <a
                    href={pdf.url}
                    download={pdf.filename}
                    className="shrink-0 font-semibold text-zinc-200 underline underline-offset-4 hover:text-white"
                  >
                    Download PDF
                  </a>
                </div>
                <iframe
                  src={pdf.url}
                  title="DFORD Returns & Exchanges Policy PDF"
                  className="h-[380px] w-full bg-zinc-900 sm:h-[560px]"
                />
              </div>
            )}

            <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-zinc-800 bg-[#111315] p-4 sm:p-6">
                <div className="flex items-center gap-2.5 text-zinc-100">
                  <ShieldCheck className="h-4 w-4 text-zinc-300" />
                  <h2 className="text-xs font-semibold uppercase tracking-[0.1em] sm:text-sm">
                    Eligible for Refund or Reshipment
                  </h2>
                </div>
                <ul className="mt-3 space-y-2 text-xs text-zinc-300 sm:mt-4 sm:text-sm">
                  <li>· Damaged or broken item upon arrival</li>
                  <li>· Defective product that fails to function properly</li>
                  <li>· Incorrect item received (wrong model or variant)</li>
                  <li>· Product significantly different from listing description</li>
                  <li>· Package confirmed lost in transit by carrier tracking</li>
                </ul>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-[#111315] p-4 sm:p-6">
                <div className="flex items-center gap-2.5 text-zinc-100">
                  <RefreshCw className="h-4 w-4 text-zinc-400" />
                  <h2 className="text-xs font-semibold uppercase tracking-[0.1em] sm:text-sm">
                    Not Eligible &amp; Exchanges
                  </h2>
                </div>
                <ul className="mt-3 space-y-2 text-xs text-zinc-400 sm:mt-4 sm:text-sm">
                  <li>· Change of mind or buyer’s remorse after delivery</li>
                  <li>· Ordering the wrong size or color by mistake</li>
                  <li>· Slight tone differences from screen lighting</li>
                  <li>· Items used, washed, or damaged after delivery</li>
                  <li>· Direct overseas exchanges (resolved via refund or replacement)</li>
                </ul>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-zinc-800 bg-[#111315] p-4 sm:mt-5 sm:p-6">
              <div className="flex items-center gap-2.5 text-zinc-100">
                <PackageCheck className="h-4 w-4 text-zinc-300" />
                <h2 className="text-xs font-semibold uppercase tracking-[0.1em] sm:text-sm">
                  How to Submit a Claim (3–7 Business Day Refund Processing)
                </h2>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-zinc-300 sm:mt-3 sm:text-sm">
                Contact DFORD support within <strong className="text-white">7 days of delivery</strong>{' '}
                with your order number, clear photos of the product and packaging, and a short
                description. Once approved with our AliExpress supplier, refunds are processed within
                3–7 business days (banks may take 5–10 business days to post).
              </p>
            </div>
          </section>
        )}

        {/* PAGE 3: FAQS */}
        {route === '/faqs' && (
          <section className="mt-6 sm:mt-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400 sm:text-[11px]">
              Here to Help · Knowledge Base
            </p>
            <h1 className="mt-2 font-display text-3xl font-medium tracking-tight text-white sm:text-5xl">
              Frequently Asked Questions
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:mt-4 sm:text-base">
              DFORD is a modern dropshipping brand powered by trusted AliExpress suppliers. Below are
              clear answers on how our direct-from-supplier fulfillment, shipping timelines, quality
              checks, and returns work.
            </p>

            {/* Primary PDF CTA + Inline Preview */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3">
              <a
                href={pdf.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-lg bg-gradient-to-b from-zinc-100 to-zinc-300 px-5 py-2.5 text-xs font-semibold text-zinc-950 shadow-[0_8px_24px_rgba(255,255,255,0.12)] transition-all hover:from-white hover:to-zinc-200 sm:min-h-[48px] sm:w-auto sm:px-6 sm:py-3 sm:text-sm"
              >
                <FileText className="h-4 w-4 shrink-0" />
                <span>{pdf.label}</span>
                <ExternalLink className="h-4 w-4 shrink-0" />
              </a>

              <button
                type="button"
                onClick={() => setShowInlinePdf((v) => !v)}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-5 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white sm:min-h-[48px] sm:w-auto sm:py-3"
              >
                <span>{showInlinePdf ? 'Hide Document Preview' : 'Preview PDF Inside Page'}</span>
              </button>
            </div>

            {showInlinePdf && (
              <div className="mt-5 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 sm:mt-6">
                <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2.5 text-xs text-zinc-400">
                  <span className="truncate pr-2">{pdf.filename}</span>
                  <a
                    href={pdf.url}
                    download={pdf.filename}
                    className="shrink-0 font-semibold text-zinc-200 underline underline-offset-4 hover:text-white"
                  >
                    Download PDF
                  </a>
                </div>
                <iframe
                  src={pdf.url}
                  title="DFORD Frequently Asked Questions PDF"
                  className="h-[380px] w-full bg-zinc-900 sm:h-[560px]"
                />
              </div>
            )}

            {/* Accordion */}
            <div className="mt-8 divide-y divide-zinc-800 overflow-hidden rounded-xl border border-zinc-800 bg-[#111315] sm:mt-10">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left transition-colors hover:bg-zinc-900/70 sm:gap-4 sm:px-6 sm:py-5"
                    >
                      <span className="flex items-center gap-2.5 text-xs font-semibold text-white sm:gap-3 sm:text-base">
                        <HelpCircle className="h-4 w-4 shrink-0 text-zinc-400" />
                        <span>{item.q}</span>
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-white' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-zinc-800/70 bg-zinc-950/40 px-4 py-3.5 pl-10 text-xs leading-relaxed text-zinc-300 sm:px-6 sm:py-4 sm:pl-13 sm:text-sm">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Quick Help Footer Actions */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-800 bg-[#111315] p-4 sm:mt-10 sm:p-6">
          <div>
            <p className="text-sm font-semibold text-white">Still need assistance with an order?</p>
            <p className="mt-1 text-xs text-zinc-400">
              Our support team replies within 24–48 hours on business days.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onOpenTracking}
              className="rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white"
            >
              Track Your Order
            </button>
            <button
              type="button"
              onClick={onOpenContact}
              className="rounded-lg bg-zinc-100 px-4 py-2.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-white"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
