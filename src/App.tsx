import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  User,
  Settings,
  FileText,
  Briefcase,
  Check,
  X,
  Handshake,
  MessageSquare,
  Upload,
  Search,
  Filter,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  ShieldCheck,
  Bell,
  Calendar,
  Building2,
  Wallet,
  Tag,
  LineChart,
  Info,
  Heart,
  Users,
} from "lucide-react";



// ----------------------------- Utilities -----------------------------
function classNames(...s: Array<string | false | null | undefined>) {
  return s.filter(Boolean).join(" ");
}

// Accent gradient token for quick theming
const ACCENT_GRAD = "bg-gradient-to-r from-indigo-500 via-sky-500 to-teal-400";
const ACCENT_TEXT = "bg-clip-text text-transparent " + ACCENT_GRAD;

// ----------------------------- Mock Data -----------------------------
const MOCK_BUYERS = [
  {
    id: "b1",
    name: "Aster Growth Partners",
    avatar: "https://api.dicebear.com/9.x/initials/svg?seed=AG",
    checkSize: "$2–8M",
    focus: ["SaaS", "Vertical B2B"],
    geo: "US & Canada",
    proof: ["Closed 3 acquisitions", "Operator-led"],
    blurb:
      "Seeking founder-led SaaS with >$1.2M ARR, 85%+ GRR. Prefer sticky workflows.",
    details: {
      thesis:
        "Acquire durable, niche SaaS with low churn and pricing power; improve retention and attach payment rails.",
      team: [
        { name: "Maya Alston", role: "Partner" },
        { name: "Ken Ito", role: "Principal" },
      ],
      timeline: "Can sign LOI in 2–3 weeks; close in ~60 days.",
      signals: ["Bank lines pre-arranged", "Dedicated integration lead"],
      socials: {
        website: "astergrowth.example",
        linkedin: "linkedin.com/astergrowth",
      },
    },
  },
  {
    id: "b2",
    name: "NorthBridge Holdings",
    avatar: "https://api.dicebear.com/9.x/initials/svg?seed=NB",
    checkSize: "$5–15M",
    focus: ["Healthcare Services", "RCM"],
    geo: "US Sunbelt",
    proof: ["PE-backed", "Active platform"],
    blurb:
      "Add-on acquisitions for healthcare services platform; EBITDA $1–5M.",
    details: {
      thesis:
        "Roll up tech-enabled services with payer exposure diversification and strong compliance culture.",
      team: [
        { name: "Dylan Shore", role: "VP" },
        { name: "Priya Ahuja", role: "Associate" },
      ],
      timeline: "LOI inside 1 week for fits; close ~45–75 days.",
      signals: ["Quality of earnings partner ready", "HIPAA compliance stack"],
      socials: {
        website: "northbridge.example",
        linkedin: "linkedin.com/northbridge",
      },
    },
  },
  {
    id: "b3",
    name: "Indigo Operators Fund I",
    avatar: "https://api.dicebear.com/9.x/initials/svg?seed=IO",
    checkSize: "$500k–3M",
    focus: ["Light Manufacturing", "Niche DTC"],
    geo: "NA & UK",
    proof: ["Self-funded", "Ops heavy"],
    blurb:
      "Looking for sticky SMBs with loyal communities; 20–40% gross margin.",
    details: {
      thesis:
        "Buy sturdy, unsexy businesses and compound with better procurement and direct channels.",
      team: [
        { name: "Zara Q.", role: "Operator" },
        { name: "Leo Tran", role: "Ops" },
      ],
      timeline: "Flexible; can structure creative earnouts.",
      signals: ["Hands-on owner-operator", "Supplier relationships"],
      socials: {
        website: "indigooperators.example",
        linkedin: "linkedin.com/indigoops",
      },
    },
  },
];

// Deal pipeline steps
const PIPE_STEPS = [
  {
    key: "intro",
    label: "Intro & NDA",
    tip: "Greet and share NDA with 1-click; AI drafts the first message.",
    icon: MessageSquare,
  },
  {
    key: "discovery",
    label: "Discovery Docs",
    tip: "Upload financials. AI summarizes trends, flags anomalies.",
    icon: FileText,
  },
  { key: "qoe", label: "QoE / Diligence", tip: "Track 3P vendors & tasks.", icon: ShieldCheck },
  { key: "term", label: "Term Sheet", tip: "Model scenarios. Redline safely.", icon: Wallet },
  { key: "integration", label: "Integration Plan", tip: "Assign 30/60/90 with AI.", icon: LineChart },
  { key: "close", label: "Close", tip: "Checklist to wire & announce.", icon: Check },
];

// ----------------------------- Layout -----------------------------
function AppShell({
  page,
  setPage,
  children,
}: {
  page: string;
  setPage: (p: string) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={classNames("h-8 w-8 rounded-xl", ACCENT_GRAD)} />
            <div className="font-semibold tracking-tight">Caprae Deals</div>
            <span className={classNames("ml-2 text-xs font-medium", ACCENT_TEXT)}>
              buyer-led matches
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm hover:bg-white">
              <Bell className="h-4 w-4" />
              Notifications
              <span className="absolute -top-1 -right-1 text-[10px] rounded-full bg-red-500 text-white px-1">3</span>
            </button>
            <button onClick={() => setPage("profile")} className="inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm hover:bg-white">
              <User className="h-4 w-4" />
              Profile
            </button>
            <button onClick={() => setPage("settings")} className="inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm hover:bg-white">
              <Settings className="h-4 w-4" />
              Settings
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-12 gap-6">
        {/* Sidebar */}
        <aside className="hidden lg:block col-span-3">
          <nav className="sticky top-20 space-y-2">
            <SideLink icon={Home} label="Home" active={page === "home"} onClick={() => setPage("home")} />
            <SideLink icon={Briefcase} label="Onboarding" active={page === "onboarding"} onClick={() => setPage("onboarding")} />
            <SideLink icon={Handshake} label="Matches" active={page === "matches"} onClick={() => setPage("matches")} />
            <SideLink icon={FileText} label="Deal Flow" active={page === "deal"} onClick={() => setPage("deal")} />
            <SideLink icon={User} label="Profile" active={page === "profile"} onClick={() => setPage("profile")} />
            <SideLink icon={Settings} label="Settings" active={page === "settings"} onClick={() => setPage("settings")} />
          </nav>
        </aside>

        {/* Main */}
        <main className="col-span-12 lg:col-span-9">{children}</main>
      </div>

      <footer className="border-t py-6 text-center text-sm text-slate-500">
        Built for the Frontend Developer Assessment — © 2025 Caprae (demo)
      </footer>
    </div>
  );
}

function SideLink({
  icon: Icon,
  label,
  active,
  onClick,
}: {
  icon: any;
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={classNames(
        "w-full flex items-center gap-3 rounded-2xl px-4 py-3 border hover:bg-white",
        active ? "border-slate-300 bg-white shadow-sm" : "border-transparent"
      )}
    >
      <Icon className="h-5 w-5" />
      <span className="font-medium">{label}</span>
    </button>
  );
}

// ----------------------------- Home -----------------------------
function HomePage({ go }: { go: (p: string) => void }) {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border bg-white p-6 shadow-sm">
        <div className="flex items-start justify-between gap-6">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Welcome to <span className={ACCENT_TEXT}>Caprae Deals</span>
            </h1>
            <p className="mt-2 text-slate-600">
              A buyer-led marketplace where sellers reach out first. After a match, both sides glide through a guided, AI-boosted acquisition workflow.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button onClick={() => go("onboarding")} className={classNames("rounded-xl px-4 py-2 text-white", ACCENT_GRAD)}>
                Start Onboarding
              </button>
              <button onClick={() => go("matches")} className="rounded-xl px-4 py-2 border hover:bg-white">
                View Matches
              </button>
              <button onClick={() => go("deal")} className="rounded-xl px-4 py-2 border hover:bg-white">
                Open Deal Pipeline
              </button>
            </div>
          </div>
          <div className="hidden md:block">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={classNames("h-28 w-28 rounded-3xl", ACCENT_GRAD)} />
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <KPI title="New Seller Intros" value="14" icon={Handshake} />
        <KPI title="Active Deals" value="5" icon={Briefcase} />
        <KPI title="Avg. Close Time" value="62 days" icon={Calendar} />
      </div>
    </div>
  );
}

function KPI({ title, value, icon: Icon }: { title: string; value: string; icon: any }) {
  return (
    <div className="rounded-3xl border bg-white p-5 shadow-sm">
      <div className="flex items-center gap-4">
        <div className={classNames("rounded-2xl p-3", ACCENT_GRAD)}>
          <Icon className="h-5 w-5 text-white" />
        </div>
        <div>
          <div className="text-sm text-slate-500">{title}</div>
          <div className="text-xl font-semibold">{value}</div>
        </div>
      </div>
    </div>
  );
}

// ----------------------------- Onboarding -----------------------------
function OnboardingPage() {
  const [role, setRole] = useState<"buyer" | "seller" | null>(null);
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">Let’s get you set up</h2>
        <p className="mt-1 text-slate-600">Choose your role to start a tailored onboarding flow.</p>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <RoleCard
            active={role === "buyer"}
            title="I am a Buyer"
            description="I’m sourcing companies to acquire or invest in."
            icon={Search}
            onClick={() => setRole("buyer")}
          />
          <RoleCard
            active={role === "seller"}
            title="I am a Seller"
            description="I want to sell my company or explore options."
            icon={Tag}
            onClick={() => setRole("seller")}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {role && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="rounded-3xl border bg-white p-6 shadow-sm"
          >
            {role === "buyer" ? <BuyerOnboarding /> : <SellerOnboarding />}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function RoleCard({
  title,
  description,
  icon: Icon,
  onClick,
  active,
}: {
  title: string;
  description: string;
  icon: any;
  onClick: () => void;
  active?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={classNames(
        "w-full text-left rounded-2xl border p-5 hover:bg-white",
        active ? "border-slate-300 bg-white shadow-sm" : "border-transparent"
      )}
    >
      <div className="flex items-center gap-3">
        <div className={classNames("rounded-xl p-3", ACCENT_GRAD)}>
          <Icon className="h-5 w-5 text-white" />
        </div>
        <div>
          <div className="font-medium">{title}</div>
          <div className="text-sm text-slate-600">{description}</div>
        </div>
      </div>
    </button>
  );
}

function Stepper({ step, steps, setStep }: { step: number; steps: string[]; setStep: (n: number) => void }) {
  return (
    <div>
      <div className="flex items-center justify-between">
        {steps.map((s, i) => (
          <div key={s} className="flex-1">
            <div className="flex items-center gap-2">
              <div className={classNames(
                "h-8 w-8 rounded-full flex items-center justify-center text-white",
                i <= step ? ACCENT_GRAD : "bg-slate-200"
              )}>{i + 1}</div>
              <div className={classNames("text-sm", i <= step ? "font-medium" : "text-slate-500")}>{s}</div>
            </div>
            {i < steps.length - 1 && <div className="h-1 mx-4 mt-2 rounded-full bg-slate-200" />}
          </div>
        ))}
      </div>
      <div className="mt-4 flex gap-2">
        <button onClick={() => setStep(Math.max(0, step - 1))} className="rounded-xl border px-3 py-2 text-sm disabled:opacity-50" disabled={step === 0}>
          <ChevronLeft className="h-4 w-4 inline" /> Back
        </button>
        <button onClick={() => setStep(Math.min(steps.length - 1, step + 1))} className={classNames("rounded-xl px-3 py-2 text-sm text-white", ACCENT_GRAD)}>
          Next <ChevronRight className="h-4 w-4 inline" />
        </button>
      </div>
    </div>
  );
}

function BuyerOnboarding() {
  const steps = ["Basics", "Thesis", "Sizing", "Signals", "Finish"];
  const [step, setStep] = useState(0);
  return (
    <div>
      <h3 className="text-lg font-semibold">Buyer Onboarding</h3>
      <p className="text-slate-600 mb-4">Tell us what you’re looking for so sellers can reach out with confidence.</p>
      <Stepper step={step} steps={steps} setStep={setStep} />
      <div className="mt-6 grid gap-4">
        {step === 0 && (
          <FormCard title="Basics" subtitle="Introduce your firm or yourself.">
            <LabeledInput label="Buyer / Firm Name" placeholder="e.g., Aster Growth Partners" />
            <LabeledInput label="Website" placeholder="https://" />
            <LabeledChips label="Target Sectors" options={["SaaS", "Healthcare Services", "Manufacturing", "FinTech", "Logistics"]} />
            <LabeledChips label="Geography" options={["US", "Canada", "UK", "EU", "APAC"]} />
          </FormCard>
        )}
        {step === 1 && (
          <FormCard title="Investment Thesis" subtitle="What makes a great fit?">
            <LabeledTextarea label="Thesis" placeholder="Summarize your thesis and unique value creation approach." />
            <LabeledInput label="Min ARR / Revenue" placeholder="$1,000,000" />
            <LabeledInput label="Preferred Moat / Signals" placeholder="e.g., low churn, workflow critical" />
          </FormCard>
        )}
        {step === 2 && (
          <FormCard title="Check Size" subtitle="How much can you write?">
            <LabeledRange label="Equity Check Range ($M)" min={0} max={50} step={1} />
            <LabeledInput label="Leverage preference" placeholder="e.g., up to 2.5x net debt/EBITDA" />
          </FormCard>
        )}
        {step === 3 && (
          <FormCard title="Credibility Signals" subtitle="Help sellers trust you at a glance.">
            <LabeledChips label="Status" options={["Self-funded", "PE-backed", "Search fund", "Independent operator"]} />
            <LabeledChips label="Proof" options={["Closed deals", "Bank lines", "Industry experts", "Operator team"]} />
            <LabeledInput label="Timeline to LOI" placeholder="e.g., 2–3 weeks" />
          </FormCard>
        )}
        {step === 4 && (
          <CompletionCard role="buyer" />
        )}
      </div>
    </div>
  );
}

function SellerOnboarding() {
  const steps = ["Company", "Financials", "Readiness", "Preferences", "Finish"];
  const [step, setStep] = useState(0);
  return (
    <div>
      <h3 className="text-lg font-semibold">Seller Onboarding</h3>
      <p className="text-slate-600 mb-4">We’ll help buyers understand your business quickly and clearly.</p>
      <Stepper step={step} steps={steps} setStep={setStep} />
      <div className="mt-6 grid gap-4">
        {step === 0 && (
          <FormCard title="Company" subtitle="Basics that show fit.">
            <LabeledInput label="Company Name" placeholder="e.g., Foxglove Software" />
            <LabeledChips label="Sector" options={["SaaS", "Healthcare Services", "Manufacturing", "FinTech", "Logistics"]} />
            <LabeledInput label="Headcount" placeholder="e.g., 22" />
          </FormCard>
        )}
        {step === 1 && (
          <FormCard title="Financial Snapshot" subtitle="High-signal metrics only.">
            <LabeledInput label="ARR / Revenue (TTM)" placeholder="$1,200,000" />
            <LabeledInput label="EBITDA (TTM)" placeholder="$280,000" />
            <LabeledInput label="Gross Retention" placeholder="e.g., 88%" />
            <LabeledInput label="Top 3 Customers % of Rev" placeholder="e.g., 27%" />
          </FormCard>
        )}
        {step === 2 && (
          <FormCard title="Deal Readiness" subtitle="We’ll guide you each step.">
            <LabeledChips label="Materials Ready" options={["P&L", "Balance Sheet", "ARR Cohorts", "Customer List", "Org Chart"]} />
            <LabeledChips label="Legal" options={["NDA OK", "IP Clean", "Vendor Contracts", "Data Room"]} />
          </FormCard>
        )}
        {step === 3 && (
          <FormCard title="Buyer Preferences" subtitle="Who should reach out to you?">
            <LabeledChips label="Buyer Type" options={["Independent", "PE-backed", "Strategic", "Operator-led"]} />
            <LabeledInput label="Minimum Proof" placeholder="e.g., 1 closed deal or bank line" />
            <LabeledInput label="Ideal Closing Window" placeholder="e.g., 60–90 days" />
          </FormCard>
        )}
        {step === 4 && <CompletionCard role="seller" />}
      </div>
    </div>
  );
}

function FormCard({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border p-5">
      <div className="mb-4">
        <h4 className="font-semibold">{title}</h4>
        {subtitle && <p className="text-sm text-slate-600">{subtitle}</p>}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">{children}</div>
    </div>
  );
}

function LabeledInput({ label, placeholder }: { label: string; placeholder?: string }) {
  return (
    <label className="space-y-1">
      <div className="text-sm font-medium">{label}</div>
      <input className="w-full rounded-xl border px-3 py-2" placeholder={placeholder} />
    </label>
  );
}

function LabeledTextarea({ label, placeholder }: { label: string; placeholder?: string }) {
  return (
    <label className="space-y-1 col-span-2">
      <div className="text-sm font-medium">{label}</div>
      <textarea className="w-full rounded-xl border px-3 py-2 h-28" placeholder={placeholder} />
    </label>
  );
}

function LabeledChips({ label, options }: { label: string; options: string[] }) {
  const [sel, setSel] = useState<string[]>([]);
  return (
    <div className="space-y-1 col-span-2">
      <div className="text-sm font-medium">{label}</div>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const active = sel.includes(opt);
          return (
            <button
              key={opt}
              onClick={() => setSel((s) => (s.includes(opt) ? s.filter((x) => x !== opt) : [...s, opt]))}
              className={classNames(
                "rounded-xl border px-3 py-1.5 text-sm",
                active ? "border-slate-300 bg-white shadow-sm" : "border-slate-200 hover:bg-white"
              )}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function LabeledRange({ label, min, max, step }: { label: string; min: number; max: number; step: number }) {
  const [val, setVal] = useState((min + max) / 2);
  return (
    <label className="space-y-1 col-span-2">
      <div className="flex items-center justify-between">
        <div className="text-sm font-medium">{label}</div>
        <div className="text-sm text-slate-600">${val}M</div>
      </div>
      <input type="range" min={min} max={max} step={step} value={val} onChange={(e) => setVal(Number(e.target.value))} className="w-full" />
    </label>
  );
}

function CompletionCard({ role }: { role: "buyer" | "seller" }) {
  return (
    <div className="rounded-2xl border p-6 text-center">
      <div className="mx-auto mb-3 h-12 w-12 rounded-2xl flex items-center justify-center text-white shadow-sm "
        style={{ background: "linear-gradient(90deg, #22d3ee, #34d399)" }}>
        <Sparkles className="h-6 w-6" />
      </div>
      <h4 className="font-semibold">You’re all set!</h4>
      <p className="text-slate-600 mt-1">
        {role === "buyer"
          ? "Your profile will surface to compatible sellers. Expect intros soon."
          : "Buyers that match your preferences can now reach out to you first."}
      </p>
      <div className="mt-4 flex justify-center gap-2">
        <button className={classNames("rounded-xl px-4 py-2 text-white", ACCENT_GRAD)}>
          Preview {role === "buyer" ? "Buyer" : "Seller"} Profile
        </button>
        <button className="rounded-xl px-4 py-2 border">Go to Home</button>
      </div>
    </div>
  );
}

// ----------------------------- Matches (Seller view of Buyers) -----------------------------
function MatchesPage() {
  const [index, setIndex] = useState(0);
  const [show, setShow] = useState<string | null>(null);
  const buyer = MOCK_BUYERS[index % MOCK_BUYERS.length];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Buyer Discovery</h2>
        <div className="flex items-center gap-2">
          <button className="rounded-xl border px-3 py-2 text-sm"><Filter className="h-4 w-4 inline" /> Filters</button>
          <button className="rounded-xl border px-3 py-2 text-sm"><Search className="h-4 w-4 inline" /> Search</button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <BuyerCard buyer={buyer} onExpand={() => setShow(buyer.id)} onAccept={() => setIndex((i) => i + 1)} onReject={() => setIndex((i) => i + 1)} />
        <AIHintPanel buyer={buyer} />
      </div>

      <AnimatePresence>
        {show && <BuyerProfileModal id={show} onClose={() => setShow(null)} />}
      </AnimatePresence>
    </div>
  );
}

function BuyerCard({ buyer, onExpand, onAccept, onReject }: { buyer: any; onExpand: () => void; onAccept: () => void; onReject: () => void }) {
  return (
    <div className="rounded-3xl border bg-white p-6 shadow-sm">
      <div className="flex items-start gap-3">
        <img src={buyer.avatar} alt={buyer.name} className="h-12 w-12 rounded-xl" />
        <div className="flex-1">
          <div className="flex justify-between">
            <div>
              <h3 className="font-semibold">{buyer.name}</h3>
              <div className="text-sm text-slate-600">{buyer.geo} • Check {buyer.checkSize}</div>
            </div>
            <button onClick={onExpand} className="text-sm inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5">
              View Profile <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {buyer.focus.map((f: string) => (
              <span key={f} className="rounded-xl border px-2.5 py-1 text-xs">{f}</span>
            ))}
          </div>
          <p className="mt-3 text-sm text-slate-700">{buyer.blurb}</p>
          <div className="mt-4 flex gap-2">
            {buyer.proof.map((p: string) => (
              <span key={p} className="inline-flex items-center gap-1 rounded-xl bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700 border border-emerald-200">
                <ShieldCheck className="h-3 w-3" /> {p}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-5 flex gap-3">
        <button onClick={onReject} className="rounded-xl border px-4 py-2 inline-flex items-center gap-2">
          <X className="h-4 w-4" /> Pass
        </button>
        <button onClick={onAccept} className={classNames("rounded-xl px-4 py-2 text-white inline-flex items-center gap-2", ACCENT_GRAD)}>
          <Heart className="h-4 w-4" /> Match
        </button>
      </div>
    </div>
  );
}

function BuyerProfileModal({ id, onClose }: { id: string; onClose: () => void }) {
  const buyer = useMemo(() => MOCK_BUYERS.find((b) => b.id === id), [id]);
  if (!buyer) return null;
  return (
    <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 24, opacity: 0 }}
        className="w-full max-w-2xl rounded-3xl border bg-white p-6 shadow-lg"
      >
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <img src={buyer.avatar} alt={buyer.name} className="h-12 w-12 rounded-xl" />
            <div>
              <h3 className="font-semibold">{buyer.name}</h3>
              <div className="text-sm text-slate-600">{buyer.geo} • Check {buyer.checkSize}</div>
            </div>
          </div>
          <button onClick={onClose} className="rounded-xl border p-2"><X className="h-4 w-4" /></button>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <InfoBlock title="Thesis" text={buyer.details.thesis} icon={Info} />
          <InfoList title="Team" items={buyer.details.team.map((t: any) => `${t.name} — ${t.role}`)} icon={Users} />
          <InfoBlock title="Timeline" text={buyer.details.timeline} icon={Calendar} />
          <InfoList title="Signals" items={buyer.details.signals} icon={ShieldCheck} />
        </div>
        <div className="mt-4 flex gap-2">
          <a className="rounded-xl border px-3 py-2 text-sm" href="#" onClick={(e) => e.preventDefault()}>Website</a>
          <a className="rounded-xl border px-3 py-2 text-sm" href="#" onClick={(e) => e.preventDefault()}>LinkedIn</a>
        </div>
      </motion.div>
    </motion.div>
  );
}

function InfoBlock({ title, text, icon: Icon }: { title: string; text: string; icon: any }) {
  return (
    <div className="rounded-2xl border p-4">
      <div className="flex items-center gap-2 mb-1">
        <Icon className="h-4 w-4" />
        <div className="text-sm font-semibold">{title}</div>
      </div>
      <p className="text-sm text-slate-700">{text}</p>
    </div>
  );
}

function InfoList({ title, items, icon: Icon }: { title: string; items: string[]; icon: any }) {
  return (
    <div className="rounded-2xl border p-4">
      <div className="flex items-center gap-2 mb-1">
        <Icon className="h-4 w-4" />
        <div className="text-sm font-semibold">{title}</div>
      </div>
      <ul className="text-sm text-slate-700 list-disc pl-5">
        {items.map((it) => (
          <li key={it}>{it}</li>
        ))}
      </ul>
    </div>
  );
}

function AIHintPanel({ buyer }: { buyer: any }) {
  return (
    <div className="rounded-3xl border bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-2">
        <Sparkles className="h-4 w-4" />
        <div className="font-medium">AI Fit Hints</div>
      </div>
      <p className="text-sm text-slate-700">
        Based on your company profile, this buyer’s thesis overlaps on <b>{buyer.focus[0]}</b> and geography <b>{buyer.geo}</b>.
      </p>
      <ul className="mt-3 text-sm list-disc pl-5">
        <li>Confidence: 82% (signals: {buyer.proof.join(", ")})</li>
        <li>Suggest sending: 2-year revenue trend + cohort retention</li>
        <li>Draft first message prepared in Deal Flow → Intro step</li>
      </ul>
    </div>
  );
}

// ----------------------------- Deal Flow -----------------------------
function DealFlowPage() {
  const [active, setActive] = useState("intro");
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Acquisition Pipeline</h2>
      <div className="grid lg:grid-cols-4 gap-4">
        <div className="lg:col-span-1 space-y-2">
          {PIPE_STEPS.map((s) => (
            <button key={s.key} onClick={() => setActive(s.key)} className={classNames("w-full text-left rounded-2xl border p-4 hover:bg-white", active === s.key ? "border-slate-300 bg-white shadow-sm" : "border-transparent")}> 
              <div className="flex items-start gap-3">
                <div className={classNames("rounded-xl p-2", ACCENT_GRAD)}>
                  <s.icon className="h-4 w-4 text-white" />
                </div>
                <div>
                  <div className="font-medium">{s.label}</div>
                  <div className="text-xs text-slate-600">{s.tip}</div>
                </div>
              </div>
            </button>
          ))}
        </div>
        <div className="lg:col-span-3">
          {active === "intro" && <IntroStep />}
          {active === "discovery" && <DiscoveryStep />}
          {active === "qoe" && <QOEStep />}
          {active === "term" && <TermSheetStep />}
          {active === "integration" && <IntegrationStep />}
          {active === "close" && <CloseStep />}
        </div>
      </div>
    </div>
  );
}

function IntroStep() {
  const draft = `Hi {BuyerName},\n\nGreat to connect. Per your thesis in {Sector}, we’re sharing high-level metrics and a short product loom. Happy to sign mutual NDA and jump on a call this week.\n\n– {SellerName}`;
  return (
    <div className="rounded-3xl border bg-white p-6 shadow-sm space-y-4">
      <h3 className="font-semibold">Intro & NDA</h3>
      <p className="text-sm text-slate-700">One-click NDA & AI-drafted intro message removes the blank-page problem.</p>
      <div>
        <div className="text-sm font-medium mb-1">AI Suggested Message</div>
        <textarea className="w-full rounded-xl border px-3 py-2 h-40">{draft}</textarea>
      </div>
      <div className="flex flex-wrap gap-2">
        <button className={classNames("rounded-xl px-4 py-2 text-white", ACCENT_GRAD)}><MessageSquare className="h-4 w-4 inline" /> Send</button>
        <button className="rounded-xl px-4 py-2 border"><FileText className="h-4 w-4 inline" /> Share NDA</button>
        <button className="rounded-xl px-4 py-2 border"><Calendar className="h-4 w-4 inline" /> Propose Times</button>
      </div>
    </div>
  );
}

function DiscoveryStep() {
  return (
    <div className="space-y-4">
      <div className="rounded-3xl border bg-white p-6 shadow-sm">
        <h3 className="font-semibold">Upload Discovery Docs</h3>
        <p className="text-sm text-slate-700">AI summarizes and flags anomalies across P&L, retention, seasonality, and customer concentration.</p>
        <div className="mt-3 flex items-center gap-3">
          <button className="rounded-xl border px-4 py-2 inline-flex items-center gap-2"><Upload className="h-4 w-4" /> Upload files</button>
          <span className="text-xs text-slate-500">Supported: CSV, XLSX, PDF</span>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <InsightCard title="Revenue YoY" value="+18%" subtitle="AI-adjusted for seasonality" icon={LineChart} />
        <InsightCard title="GRR" value="86%" subtitle="Watch: SMB churn spike Q2" icon={LineChart} />
        <InsightCard title="Top 3 Cust. %" value="31%" subtitle="Moderate concentration risk" icon={Building2} />
      </div>

      <AIAnalyzer />
    </div>
  );
}

function InsightCard({ title, value, subtitle, icon: Icon }: { title: string; value: string; subtitle: string; icon: any }) {
  return (
    <div className="rounded-2xl border bg-white p-4">
      <div className="flex items-center gap-2">
        <div className={classNames("rounded-xl p-2", ACCENT_GRAD)}>
          <Icon className="h-4 w-4 text-white" />
        </div>
        <div>
          <div className="text-sm text-slate-500">{title}</div>
          <div className="text-lg font-semibold">{value}</div>
          <div className="text-xs text-slate-500">{subtitle}</div>
        </div>
      </div>
    </div>
  );
}

function AIAnalyzer() {
  const [text, setText] = useState("");
  const [out, setOut] = useState<string | null>(null);
  const analyze = () => {
    const risk = /churn|decline|drop|volatile|lawsuit/i.test(text);
    const growth = /growth|up|increase|expand|pipeline/i.test(text);
    const summary = [
      growth ? "Momentum appears positive on topline." : "Topline momentum unclear.",
      risk ? "Flagged potential risk items; suggest deeper QoE." : "No obvious risk terms detected.",
      "Recommend sharing 24-mo cohort table and CAC/LTV for next call.",
    ].join(" ");
    setOut(summary);
  };
  return (
    <div className="rounded-2xl border bg-white p-4">
      <div className="flex items-center gap-2 mb-2">
        <Sparkles className="h-4 w-4" />
        <div className="font-medium">AI Document Summarizer (mock)</div>
      </div>
      <textarea value={text} onChange={(e) => setText(e.target.value)} className="w-full rounded-xl border px-3 py-2 h-28" placeholder="Paste OCR text or key metrics here (mock)." />
      <div className="mt-2 flex gap-2">
        <button onClick={analyze} className={classNames("rounded-xl px-3 py-2 text-white text-sm", ACCENT_GRAD)}>
          Analyze
        </button>
        {out && <span className="text-sm text-slate-700">{out}</span>}
      </div>
    </div>
  );
}

function QOEStep() {
  const tasks = [
    { id: 1, label: "Engage QoE provider", owner: "Buyer", done: false },
    { id: 2, label: "Legal review of IP + contracts", owner: "Buyer", done: true },
    { id: 3, label: "Security & compliance checklist", owner: "Seller", done: false },
  ];
  return (
    <div className="rounded-3xl border bg-white p-6 shadow-sm">
      <h3 className="font-semibold">QoE / Diligence</h3>
      <p className="text-sm text-slate-700 mb-3">Shared task board with ownership and due dates. AI suggests assignees and deadlines.</p>
      <div className="divide-y">
        {tasks.map((t) => (
          <div key={t.id} className="py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <input type="checkbox" defaultChecked={t.done} className="h-4 w-4" />
              <div>{t.label}</div>
            </div>
            <span className="text-xs rounded-lg border px-2 py-1">Owner: {t.owner}</span>
          </div>
        ))}
      </div>
      <button className={classNames("mt-4 rounded-xl px-3 py-2 text-sm text-white", ACCENT_GRAD)}>Auto-assign Next 3 Tasks</button>
    </div>
  );
}

function TermSheetStep() {
  return (
    <div className="rounded-3xl border bg-white p-6 shadow-sm space-y-3">
      <h3 className="font-semibold">Term Sheet</h3>
      <p className="text-sm text-slate-700">Scenario model, track redlines, and maintain version safety.</p>
      <div className="grid sm:grid-cols-3 gap-3">
        <TSField label="Enterprise Value" value="$6,800,000" />
        <TSField label="Cash at Close" value="$5,400,000" />
        <TSField label="Seller Note" value="$800,000" />
        <TSField label="Earnout (24 mo)" value="Up to $600,000" />
        <TSField label="Working Capital Peg" value="$350,000" />
        <TSField label="No-Shop" value="45 days" />
      </div>
      <div className="flex gap-2">
        <button className="rounded-xl border px-3 py-2 text-sm">Download PDF</button>
        <button className={classNames("rounded-xl px-3 py-2 text-sm text-white", ACCENT_GRAD)}>Send Redline</button>
      </div>
    </div>
  );
}

function TSField({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border p-3">
      <div className="text-xs text-slate-500">{label}</div>
      <div className="font-medium">{value}</div>
    </div>
  );
}

function IntegrationStep() {
  return (
    <div className="rounded-3xl border bg-white p-6 shadow-sm space-y-3">
      <h3 className="font-semibold">Integration Plan</h3>
      <p className="text-sm text-slate-700">AI crafts 30/60/90-day plans based on company type and org footprint.</p>
      <div className="grid sm:grid-cols-3 gap-3">
        <Milestone title="Day 30" items={["Comms plan", "Close books", "Tooling access"]} />
        <Milestone title="Day 60" items={["Pricing audit", "Vendor review", "Top 20 customers calls"]} />
        <Milestone title="Day 90" items={["Roadmap lock", "Hiring plan", "NPS baseline"]} />
      </div>
      <button className={classNames("rounded-xl px-3 py-2 text-sm text-white", ACCENT_GRAD)}>Regenerate Plan</button>
    </div>
  );
}

function Milestone({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-xl border p-3">
      <div className="font-semibold">{title}</div>
      <ul className="text-sm text-slate-700 list-disc pl-5 mt-1">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

function CloseStep() {
  return (
    <div className="rounded-3xl border bg-white p-6 shadow-sm space-y-3">
      <h3 className="font-semibold">Close Checklist</h3>
      <ul className="text-sm list-disc pl-5">
        <li>Final funds flow confirmed</li>
        <li>Press release + customer email draft approved</li>
        <li>Post-close Day 1 schedule shared</li>
      </ul>
      <button className={classNames("rounded-xl px-3 py-2 text-sm text-white", ACCENT_GRAD)}>Mark Deal Closed</button>
    </div>
  );
}

// ----------------------------- Profile & Settings -----------------------------
function ProfilePage() {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">My Profile</h2>
        <div className="mt-4 grid sm:grid-cols-3 gap-4">
          <LabeledInput label="Name" placeholder="Jane Founder" />
          <LabeledInput label="Email" placeholder="jane@company.com" />
          <LabeledInput label="Timezone" placeholder="EST" />
          <LabeledTextarea label="Bio" placeholder="Founder/operator with 10+ years in B2B software." />
        </div>
        <div className="mt-3">
          <button className={classNames("rounded-xl px-3 py-2 text-sm text-white", ACCENT_GRAD)}>Save</button>
        </div>
      </div>
      <div className="rounded-3xl border bg-white p-6 shadow-sm">
        <h3 className="font-semibold">Connected Accounts</h3>
        <div className="mt-2 flex flex-wrap gap-2">
          <span className="rounded-xl border px-3 py-1.5 text-sm">Google Drive</span>
          <span className="rounded-xl border px-3 py-1.5 text-sm">Dropbox</span>
          <span className="rounded-xl border px-3 py-1.5 text-sm">DocuSign</span>
        </div>
      </div>
    </div>
  );
}

function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">Settings</h2>
        <div className="mt-4 grid sm:grid-cols-2 gap-4">
          <ToggleRow label="Enable AI suggestions" />
          <ToggleRow label="Auto-share NDA on match" />
          <ToggleRow label="Notify on stage changes" />
          <ToggleRow label="Weekly digest email" />
        </div>
      </div>
    </div>
  );
}

function ToggleRow({ label }: { label: string }) {
  const [on, setOn] = useState(true);
  return (
    <div className="flex items-center justify-between rounded-xl border p-3">
      <div className="text-sm">{label}</div>
      <button onClick={() => setOn((o) => !o)} className={classNames("h-6 w-11 rounded-full relative transition", on ? "bg-emerald-500" : "bg-slate-300")}> 
        <span className={classNames("absolute top-0.5 h-5 w-5 rounded-full bg-white transition", on ? "right-0.5" : "left-0.5")} />
      </button>
    </div>
  );
}

// ----------------------------- Root -----------------------------
export default function App() {
  const [page, setPage] = useState("home");
  return (
    <AppShell page={page} setPage={setPage}>
      {page === "home" && <HomePage go={setPage} />}
      {page === "onboarding" && <OnboardingPage />}
      {page === "matches" && <MatchesPage />}
      {page === "deal" && <DealFlowPage />}
      {page === "profile" && <ProfilePage />}
      {page === "settings" && <SettingsPage />}
    </AppShell>
  );
}
