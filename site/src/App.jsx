import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const ease = [0.22, 1, 0.36, 1];
const SITE = "https://www.lootrush.com";
const REPO = "https://github.com/dhruvpaleja/lootrush-by-dhruv";
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- content: only claims lootrush.com makes (checked 6 Dec 2026) ---------- */
export const HUB = {
  title: "LootRush corridor pages: get paid in USD from the Philippines, México and Argentina (concept)",
  desc: "Three finished corridor pages for LootRush, each answering one search in its market's language, prerendered with titles, FAQ schema, a sitemap and robots.txt. Unofficial concept by Dhruv Paleja.",
};
const RAILS = ["ACH", "SEPA", "Pix", "SWIFT", "Wire"];
export const CORRIDORS = [
  {
    slug: "philippines", lang: "en", flag: "PH", country: "the Philippines", short: "Philippines", img: "/m/amalfi.jpg",
    title: "Get paid in USD from the Philippines | LootRush",
    desc: "Open a LootRush account from the Philippines with no local bank. Receive USD and EUR, hold stablecoins, and spend with a virtual Visa card that works with Apple Pay and Google Pay.",
    h1: ["Get paid in USD", "from the Philippines."],
    lede: "For freelancers, VAs and remote employees with clients in the US and Europe. Open a modern financial account from the Philippines, no local bank required, and get paid in USD within seconds.",
    cta: "Get started",
    points: [
      ["Receive USD and EUR", "Accept payments over ACH, SEPA, SWIFT, wire and more. One account connects you to the world's payment infrastructure."],
      ["Hold what you want", "Keep balances in USD, EUR, stablecoins like USDC and EURC, and tokenized assets. Convert when the rate works for you, not when you're forced to."],
      ["Spend anywhere Visa works", "Spend in USD, settle in stablecoins. Virtual and physical cards, Apple Pay and Google Pay, and no U.S. residency required."],
    ],
    faq: [
      ["Do I need a bank account in the Philippines?", "No. LootRush lets you open a modern financial account from any country with no local bank required."],
      ["How do US clients pay me?", "They send USD the way they already pay people: ACH, wire or SWIFT. European clients can use SEPA. Payments arrive in your LootRush account."],
      ["Do I need a US address for the card?", "No. The LootRush card needs no U.S. residency. It works anywhere Visa is accepted, online and in-store, and with Apple Pay and Google Pay."],
      ["Who holds my money?", "You do. Balances sit in your own smart contract wallet. Regulated services such as virtual accounts, transfers and cards come from licensed partners connected through LootPay."],
    ],
  },
  {
    slug: "mexico", lang: "es", flag: "MX", country: "México", short: "México", img: "/m/village.jpg",
    title: "Recibe pagos en dólares desde México | LootRush",
    desc: "Abre una cuenta LootRush desde México sin banco local. Recibe USD y EUR, guarda stablecoins y paga con una tarjeta Visa virtual compatible con Apple Pay y Google Pay.",
    h1: ["Cobra en dólares", "desde México."],
    lede: "Para freelancers y equipos remotos con clientes en Estados Unidos y Europa. Abre una cuenta financiera moderna desde México, sin banco local, y recibe tus pagos en USD en segundos.",
    cta: "Empezar",
    points: [
      ["Recibe USD y EUR", "Acepta pagos por ACH, SEPA, SWIFT, transferencia bancaria y más. Una sola cuenta conectada a la infraestructura de pagos del mundo."],
      ["Guarda lo que quieras", "Mantén saldos en USD, EUR, stablecoins como USDC y EURC, y activos tokenizados. Convierte cuando el tipo de cambio te convenga."],
      ["Paga donde acepten Visa", "Gasta en USD y liquida en stablecoins. Tarjetas virtuales y físicas, Apple Pay y Google Pay, sin necesidad de residencia en EE. UU."],
    ],
    faq: [
      ["¿Necesito una cuenta bancaria en México?", "No. Con LootRush abres una cuenta financiera moderna desde cualquier país, sin banco local."],
      ["¿Cómo me pagan mis clientes de EE. UU.?", "Te envían dólares como ya pagan a otras personas: por ACH, transferencia o SWIFT. Los clientes en Europa pueden usar SEPA."],
      ["¿Necesito domicilio en EE. UU. para la tarjeta?", "No. La tarjeta LootRush no requiere residencia en EE. UU. Funciona donde se acepte Visa, en línea y en tiendas, y con Apple Pay y Google Pay."],
      ["¿Quién custodia mi dinero?", "Tú. Tus saldos están en tu propia billetera de contrato inteligente. Los servicios regulados, como cuentas virtuales, transferencias y tarjetas, los prestan socios con licencia conectados a través de LootPay."],
    ],
  },
  {
    slug: "argentina", lang: "es", flag: "AR", country: "Argentina", short: "Argentina", img: "/m/paris.jpg",
    title: "Recibe pagos en dólares desde Argentina | LootRush",
    desc: "Abre una cuenta LootRush desde Argentina sin banco local. Recibe USD y EUR, guarda USDC y EURC, convierte cuando te convenga y paga con una tarjeta Visa.",
    h1: ["Cobra en dólares", "desde Argentina."],
    lede: "Para quienes trabajan desde Argentina para clientes de afuera. Recibe USD en segundos, guarda dólares digitales y convierte solo cuando el tipo de cambio te convenga.",
    cta: "Empezar",
    points: [
      ["Recibe USD y EUR", "ACH, SEPA, SWIFT, transferencia bancaria y más, a través de los socios con licencia de LootPay."],
      ["Ahorra en dólares digitales", "Mantén saldos en USDC, EURC y activos tokenizados, y convierte entre ellos cuando el tipo de cambio te convenga, no cuando te obliguen."],
      ["Una tarjeta global", "Gasta en USD y liquida en stablecoins, donde se acepte Visa. Virtual y física, con Apple Pay y Google Pay, sin residencia en EE. UU."],
    ],
    faq: [
      ["¿Necesito una cuenta bancaria en Argentina?", "No. Con LootRush abres una cuenta financiera moderna desde cualquier país, sin banco local."],
      ["¿Puedo guardar mis ingresos en dólares?", "Sí. Puedes mantener saldos en USD, EUR y stablecoins como USDC y EURC, y convertir cuando te convenga."],
      ["¿Necesito domicilio en EE. UU. para la tarjeta?", "No. La tarjeta LootRush no requiere residencia en EE. UU. y funciona donde se acepte Visa."],
      ["¿Quién custodia mi dinero?", "Tú. Tus saldos están en tu propia billetera de contrato inteligente. Los servicios regulados los prestan socios con licencia conectados a través de LootPay."],
    ],
  },
];
const MORE = ["Colombia", "Brasil", "Nigeria", "Kenya", "India", "Pakistan", "Vietnam", "Egypt", "Perú"];
const HERO_WORDS = ["the Philippines.", "México.", "Argentina.", "180+ countries."];

export const routeFromPath = (p) => {
  const m = p.match(/\/get-paid-in-usd\/([a-z-]+)/);
  return m ? `/get-paid-in-usd/${m[1]}/` : "/";
};

/* ---------- motion helpers ---------- */
function useSmoothScroll() {
  useEffect(() => {
    if (reduced()) return;
    let lenis, id = 0, alive = true;
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      const href = a?.getAttribute("href");
      if (!a || !href || href === "#" || !lenis) return;
      const el = document.querySelector(href);
      if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: -100 }); }
    };
    import("lenis").then(({ default: Lenis }) => {
      if (!alive) return;
      lenis = new Lenis({ lerp: 0.1 });
      const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
      id = requestAnimationFrame(raf);
    });
    document.addEventListener("click", onClick);
    return () => { alive = false; cancelAnimationFrame(id); lenis?.destroy(); document.removeEventListener("click", onClick); };
  }, []);
}
function Reveal({ children, delay = 0, className = "", y = 20, as = "div", ...rest }) {
  const M = motion[as];
  return (
    <M className={className} initial={{ opacity: 0, y, filter: "blur(8px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.9, delay, ease }} {...rest}>
      {children}
    </M>
  );
}
function RotatingWord({ word }) {
  return (
    <span className="relative inline-block h-[1.08em] overflow-hidden align-top text-violet">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={word} className="inline-flex" initial="hidden" animate="show" exit="exit">
          {word.split("").map((ch, k) => (
            <motion.span key={k} className="inline-block whitespace-pre"
              variants={{ hidden: { y: "100%", opacity: 0, filter: "blur(6px)" }, show: { y: 0, opacity: 1, filter: "blur(0px)" }, exit: { y: "-100%", opacity: 0, filter: "blur(6px)", transition: { duration: 0.22, delay: k * 0.008, ease: "easeIn" } } }}
              transition={{ duration: 0.5, delay: k * 0.022, ease }}>{ch}</motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const B = "inline-flex items-center justify-center whitespace-nowrap rounded-full font-semibold transition duration-300 active:scale-[.97]";
const SZ = "h-[52px] px-7 text-[16px]";
const WHITE = "bg-white text-ink hover:-translate-y-0.5";
const VIOLET = "bg-violet text-white hover:-translate-y-0.5 hover:bg-[#8350ff]";
const GHOST = "border border-white/20 text-white hover:-translate-y-0.5 hover:bg-white/10";

function ConceptStrip() {
  return (
    <div className="fixed inset-x-0 top-0 z-[60] flex h-7 items-center justify-center border-b border-white/10 bg-[#0b0b0c] px-3 text-center text-[12px] leading-none text-white/80" style={{ fontFamily: "system-ui, sans-serif" }}>
      <span>Concept by <a href="https://dhruvpaleja.vercel.app" className="text-white underline underline-offset-2">Dhruv Paleja</a> &middot; not LootRush&rsquo;s official site</span>
    </div>
  );
}
function Logo() {
  return <span className="flex items-center gap-2.5 text-[21px] font-bold tracking-[-0.03em] text-white"><img src="/m/icon.svg" alt="" width="30" height="30" className="h-[30px] w-[30px]" />lootrush</span>;
}
function Nav({ route }) {
  return (
    <motion.header initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }} className="fixed inset-x-0 top-7 z-50 border-b border-white/[.06] bg-void/80 backdrop-blur-xl">
      <div className="mx-auto flex h-[64px] max-w-[1240px] items-center gap-8 px-5 sm:px-8">
        <a href="/" aria-label="LootRush corridor pages, home"><Logo /></a>
        <nav className="hidden items-center gap-6 text-[14px] text-white/70 md:flex">
          {CORRIDORS.map((c) => <a key={c.slug} href={`/get-paid-in-usd/${c.slug}/`} className={`transition hover:text-white ${route.includes(c.slug) ? "text-white" : ""}`}>{c.short}</a>)}
          <a href="/#sitemap" className="transition hover:text-white">Sitemap</a>
        </nav>
        <a href={SITE} className={`${B} ml-auto h-10 px-5 text-[14px] ${VIOLET}`}>lootrush.com</a>
      </div>
    </motion.header>
  );
}

/* sample events, styled like the cards on lootrush.com */
const FEED = [
  ["Payment received", "$2,540.00", "USD Wire", "Acme Solutions Ltd."],
  ["Received", "€980.00", "SEPA", "Acme Solutions Ltd."],
  ["Payment received", "$1,250.00", "ACH", "Client in New York"],
  ["Converted", "1,820.45 USDC", "USD → USDC", "Your balance"],
];
function Feed() {
  const [n, setN] = useState(0);
  useEffect(() => { if (reduced()) return; const t = setInterval(() => setN((x) => x + 1), 2200); return () => clearInterval(t); }, []);
  const items = [0, 1, 2].map((k) => FEED[(n + k) % FEED.length]);
  return (
    <div className="w-[300px] space-y-2.5">
      <AnimatePresence initial={false} mode="popLayout">
        {items.map(([t, amt, rail, from], k) => (
          <motion.div key={`${n + k}`} layout initial={{ opacity: 0, y: -24, scale: 0.95 }} animate={{ opacity: 1 - k * 0.22, y: 0, scale: 1 - k * 0.03 }} exit={{ opacity: 0, y: 24 }} transition={{ duration: 0.55, ease }}
            className="rounded-[18px] border border-white/10 bg-[rgba(20,20,32,0.92)] p-4 text-white shadow-[0_20px_60px_-20px_rgba(0,0,0,.8)] backdrop-blur">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-violet/20 text-violet"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg></span>
              <span className="leading-tight"><span className="block text-[12px] text-white/55">{t}</span><b className="text-[18px] font-bold tracking-[-0.02em]">{amt}</b></span>
              <span className="ml-auto rounded-full bg-mint/15 px-2.5 py-1 text-[11px] font-semibold text-mint">Completed</span>
            </div>
            <div className="mt-3 flex justify-between border-t border-white/10 pt-2.5 text-[12px] text-white/55"><span>{from}</span><span>{rail}</span></div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

function Hero({ c }) {
  const ref = useRef(null);
  const [w, setW] = useState(0);
  useEffect(() => { if (c || reduced()) return; const t = setInterval(() => setW((x) => (x + 1) % HERO_WORDS.length), 2400); return () => clearInterval(t); }, [c]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const iy = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fy = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const line = { hidden: { opacity: 0, y: 36, filter: "blur(10px)" }, show: (k) => ({ opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1, delay: 0.2 + k * 0.12, ease } }) };
  return (
    <section ref={ref} className="relative overflow-hidden bg-void pt-[120px] text-white sm:pt-[140px]">
      <motion.img style={{ y: iy }} src={c ? c.img : "/m/hero.jpg"} alt="" className="pointer-events-none absolute inset-y-0 right-0 h-full w-full object-cover opacity-45 sm:w-[62%] sm:opacity-80 [mask-image:linear-gradient(90deg,transparent,#000_40%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_15%_40%,rgba(115,49,255,.22),transparent)]" />
      <div className="relative mx-auto grid max-w-[1240px] grid-cols-1 items-end gap-10 px-5 pb-20 sm:px-8 lg:grid-cols-[minmax(0,1.3fr)_auto] lg:pb-28">
        <div>
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.1 }} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[13px] text-white/80">
            {c ? <><b className="font-mono text-violet">{c.flag}</b>{c.lang === "es" ? "Página de corredor" : "Corridor page"} &middot; /get-paid-in-usd/{c.slug}</> : <>One page per search &middot; 3 finished, 180+ possible</>}
          </motion.span>
          <h1 className="mt-6 text-[clamp(44px,7.2vw,100px)] font-bold leading-[.98] tracking-[-0.05em]">
            {c ? c.h1.map((l, k) => <motion.span key={k} custom={k} variants={line} initial="hidden" animate="show" className={`block ${k ? "text-violet" : ""}`}>{l}</motion.span>) : (
              <>
                <motion.span custom={0} variants={line} initial="hidden" animate="show" className="block">Get paid in USD</motion.span>
                <motion.span custom={1} variants={line} initial="hidden" animate="show" className="block">from <span className="sm:whitespace-nowrap"><RotatingWord word={HERO_WORDS[w]} /></span></motion.span>
              </>
            )}
          </h1>
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.55, ease }} className="mt-6 max-w-[560px] text-[18px] leading-[1.6] text-white/75">
            {c ? c.lede : "lootrush.com is one landing page: its sitemap lists zero URLs and robots.txt is a 404. So the person searching “receive USD in the Philippines” never lands on you. These are the pages that would catch them, in their language, built only from what your homepage already says."}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.7, ease }} className="mt-8 flex flex-col gap-3 sm:flex-row">
            {c ? <><a href={SITE} className={`${B} ${SZ} ${WHITE}`}>{c.cta}</a><a href="#faq" className={`${B} ${SZ} ${GHOST}`}>{c.lang === "es" ? "Preguntas frecuentes" : "Questions"}</a></>
              : <><a href="#pages" className={`${B} ${SZ} ${WHITE}`}>Open the three pages</a><a href="#sitemap" className={`${B} ${SZ} ${GHOST}`}>Build the sitemap</a></>}
          </motion.div>
        </div>
        <motion.div style={{ y: fy }} initial={{ opacity: 0, y: 40, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1.2, delay: 0.4, ease }} className="hidden justify-self-end lg:block">
          <Feed />
          <p className="mt-3 text-center text-[12px] text-white/45">Sample data, styled like lootrush.com&rsquo;s own cards</p>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- marquee: their photos and their rails ---------- */
function Marquee() {
  const pics = [["/m/amalfi.jpg", "Available to 180+ countries"], ["/m/paris.jpg", "Receive USD/EUR payments"], ["/m/village.jpg", "Local and global transfers"], ["/m/hero.jpg", "Multi-currency"]];
  const chips = [...RAILS, "USDC", "EURC", "Visa", "Apple Pay", "Google Pay"];
  const row = [...pics, ...pics];
  return (
    <section aria-label="LootRush imagery and payment rails" className="relative overflow-hidden bg-void pb-20">
      <div className="flex w-max gap-4 [animation:ticker_60s_linear_infinite] hover:[animation-play-state:paused]">
        {row.map(([src, cap], k) => (
          <figure key={k} aria-hidden={k >= pics.length} className="group relative h-[260px] w-[260px] shrink-0 overflow-hidden rounded-[22px] sm:h-[300px] sm:w-[300px]">
            <img src={src} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <figcaption className="absolute inset-x-3 bottom-3 rounded-[12px] bg-black/55 px-3 py-2 text-[13px] font-medium text-white backdrop-blur">{cap}</figcaption>
          </figure>
        ))}
      </div>
      <div className="mx-auto mt-8 flex max-w-[1240px] flex-wrap justify-center gap-2 px-5">
        {chips.map((c) => <span key={c} className="rounded-full border border-white/10 bg-white/[.04] px-4 py-2 font-mono text-[13px] text-white/75">{c}</span>)}
      </div>
      <p className="mt-5 text-center text-[13px] text-white/40">Photos captured from lootrush.com. Rails and card features as listed there.</p>
    </section>
  );
}

/* ---------- the wow: build the sitemap, see each page in search ---------- */
function Sitemap() {
  const [on, setOn] = useState(["philippines", "mexico", "argentina"]);
  const [sel, setSel] = useState("philippines");
  const all = [...CORRIDORS.map((c) => ({ slug: c.slug, name: c.short, built: true })), ...MORE.map((m) => ({ slug: m.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""), name: m, built: false }))];
  const toggle = (s) => { setOn((o) => (o.includes(s) ? o.filter((x) => x !== s) : [...o, s])); setSel(s); };
  const pick = CORRIDORS.find((c) => c.slug === sel);
  const name = all.find((a) => a.slug === sel)?.name;
  return (
    <section id="sitemap" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <Reveal as="h2" className="max-w-[880px] text-[clamp(36px,5vw,64px)] font-bold leading-[1] tracking-[-0.045em]">Your sitemap lists zero pages. Add a country.</Reveal>
        <Reveal delay={0.08} as="p" className="mt-5 max-w-[640px] text-[17px] leading-[1.65] text-mute">Each corridor is one page with its own URL, title, description and FAQ schema. Tap countries to add them and watch the sitemap fill. Three are finished and open; the rest are the same template, ready for your copy and compliance review.</Reveal>
        <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-2">
          {all.map((a) => (
            <button key={a.slug} aria-pressed={on.includes(a.slug)} onClick={() => toggle(a.slug)}
              className={`rounded-full border px-4 py-2.5 text-[14px] font-medium transition ${on.includes(a.slug) ? "border-violet bg-violet text-white" : "border-black/10 bg-white text-ink hover:border-violet/50"}`}>
              {a.name}{a.built && <span className="ml-1.5 text-[11px] opacity-70">built</span>}
            </button>
          ))}
        </Reveal>
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Reveal className="min-w-0 overflow-hidden rounded-[22px] bg-ink text-white">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 font-mono text-[12px] text-white/55"><span>sitemap.xml</span><span><b className="text-violet">{on.length}</b> URLs (lootrush.com today: 0)</span></div>
            <pre className="m-0 h-[340px] overflow-auto p-5 font-mono text-[12.5px] leading-[1.75] text-white/70">
              <span>{'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'}</span>
              <span>{"  <url><loc>https://www.lootrush.com/</loc></url>\n"}</span>
              <AnimatePresence initial={false}>
                {on.map((s) => (
                  <motion.span key={s} initial={{ opacity: 0, backgroundColor: "rgba(115,49,255,.45)" }} animate={{ opacity: 1, backgroundColor: "rgba(115,49,255,0)" }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }} className="block">
                    {`  <url><loc>https://www.lootrush.com/get-paid-in-usd/${s}</loc></url>`}
                  </motion.span>
                ))}
              </AnimatePresence>
              <span>{"</urlset>"}</span>
            </pre>
          </Reveal>
          <Reveal delay={0.08} className="min-w-0 rounded-[22px] bg-white p-6 sm:p-8">
            <p className="text-[13px] font-medium text-mute">How it reads in search</p>
            <AnimatePresence mode="wait">
              <motion.div key={sel} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35, ease }} className="mt-4" style={{ fontFamily: "Arial, sans-serif" }}>
                <div className="flex items-center gap-3"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f1f3f4]"><img src="/m/icon.svg" alt="" className="h-4 w-4" /></span><span className="leading-tight"><span className="block text-[14px] text-[#202124]">LootRush</span><span className="block break-all text-[12px] text-[#4d5156]">https://www.lootrush.com › get-paid-in-usd › {sel}</span></span></div>
                <p className="mt-2 text-[20px] leading-[1.3] text-[#1a0dab]">{pick ? pick.title : `Get paid in USD from ${name} | LootRush`}</p>
                <p className="mt-1 text-[14px] leading-[1.58] text-[#4d5156]">{pick ? pick.desc : `Open a LootRush account from ${name} with no local bank. Receive USD and EUR, hold stablecoins, and spend with a virtual Visa card.`}</p>
              </motion.div>
            </AnimatePresence>
            <div className="mt-8 border-t border-black/5 pt-6">
              {pick ? <a href={`/get-paid-in-usd/${pick.slug}/`} className={`${B} h-12 px-6 text-[15px] ${VIOLET}`}>Open the {pick.short} page</a>
                : <p className="text-[14px] leading-[1.6] text-mute">Template ready. Needs your copy check and confirmation that {name} is a supported country before it goes live.</p>}
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.1} as="p" className="mt-5 text-[14px] text-mute">lootrush.com, checked 6 Dec 2026 in a browser: /sitemap.xml is an empty &lt;urlset&gt;, /robots.txt returns the app&rsquo;s 404 page, and the server HTML body is empty until JavaScript runs. Requests without a browser now get Cloudflare&rsquo;s &ldquo;Just a moment&rdquo; page, so it&rsquo;s worth checking the bot settings let verified search and AI crawlers through.</Reveal>
      </div>
    </section>
  );
}

function Pages() {
  return (
    <section id="pages" className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 sm:py-28">
      <Reveal as="h2" className="max-w-[820px] text-[clamp(36px,5vw,64px)] font-bold leading-[1] tracking-[-0.045em]">Three corridors, finished.</Reveal>
      <Reveal delay={0.08} as="p" className="mt-5 max-w-[620px] text-[17px] leading-[1.65] text-mute">English for the Philippines, Spanish for México and Argentina, matching the languages lootrush.com already offers. Every page is prerendered HTML, so crawlers read it without running JavaScript.</Reveal>
      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        {CORRIDORS.map((c, k) => (
          <Reveal key={c.slug} delay={k * 0.07}>
            <a href={`/get-paid-in-usd/${c.slug}/`} className="group block overflow-hidden rounded-[24px] bg-void text-white">
              <div className="relative aspect-[4/3] overflow-hidden"><img src={c.img} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /></div>
              <div className="p-6"><span className="mb-3 inline-block rounded-full border border-white/15 px-3 py-1 font-mono text-[12px] text-lilac">{c.flag} &middot; {c.lang.toUpperCase()}</span><b className="block text-[22px] font-bold leading-[1.15] tracking-[-0.03em]">{c.h1.join(" ")}</b><span className="mt-2 block font-mono text-[12px] text-white/50">/get-paid-in-usd/{c.slug}</span></div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- a corridor page body ---------- */
function Corridor({ c }) {
  const es = c.lang === "es";
  const [open, setOpen] = useState(0);
  return (
    <>
      <section className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 sm:py-28">
        <Reveal as="h2" className="max-w-[760px] text-[clamp(34px,4.6vw,58px)] font-bold leading-[1.02] tracking-[-0.045em]">{es ? "Una cuenta, todo el mundo." : "One account, the whole world."}</Reveal>
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {c.points.map(([h, t], k) => (
            <Reveal key={h} delay={k * 0.07} className="rounded-[24px] bg-paper p-7">
              <span className="font-mono text-[13px] text-violet">0{k + 1}</span>
              <h3 className="mt-5 text-[22px] font-bold leading-[1.15] tracking-[-0.03em]">{h}</h3>
              <p className="mt-3 text-[16px] leading-[1.6] text-mute">{t}</p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1} className="mt-5 flex flex-wrap gap-2">{RAILS.map((r) => <span key={r} className="rounded-full border border-black/10 px-4 py-2 font-mono text-[13px]">{r}</span>)}</Reveal>
      </section>
      <section className="bg-void py-20 text-white sm:py-28">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-[clamp(34px,4.6vw,58px)] font-bold leading-[1.02] tracking-[-0.045em]">{es ? "Una tarjeta global para cualquiera." : "A global card for anyone, anywhere."}</h2>
            <p className="mt-5 max-w-[480px] text-[17px] leading-[1.65] text-white/70">{es ? "Gasta en USD, liquida en stablecoins, úsala donde se acepte Visa. Sin residencia en EE. UU." : "Spend in USD, settle in stablecoins, use anywhere Visa is accepted. No U.S. residency required."}</p>
          </Reveal>
          <Reveal delay={0.08} className="flex justify-center">
            <motion.div whileHover={{ rotateY: -12, rotateX: 6 }} transition={{ type: "spring", stiffness: 120, damping: 14 }} style={{ transformPerspective: 900 }}
              className="relative aspect-[1.586] w-full max-w-[420px] overflow-hidden rounded-[22px] bg-[linear-gradient(135deg,#7331ff,#3a1a99_55%,#140a33)] p-6 shadow-[0_40px_90px_-30px_rgba(115,49,255,.7)]">
              <div className="flex items-center justify-between"><img src="/m/icon.svg" alt="" className="h-8 w-8" /><span className="font-mono text-[12px] text-white/70">{es ? "Virtual" : "Virtual"}</span></div>
              <span className="absolute bottom-16 left-6 font-mono text-[20px] tracking-[0.12em] text-white/90">&bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull; 8506</span>
              <span className="absolute bottom-6 left-6 text-[14px] font-semibold tracking-[0.06em] text-white/80">{es ? "TU NOMBRE" : "YOUR NAME"}</span>
              <span className="absolute bottom-5 right-6 text-[26px] font-bold italic text-white">VISA</span>
            </motion.div>
          </Reveal>
        </div>
      </section>
      <section id="faq" className="mx-auto max-w-[860px] px-5 py-20 sm:px-8 sm:py-28">
        <Reveal as="h2" className="text-[clamp(34px,4.6vw,58px)] font-bold leading-[1.02] tracking-[-0.045em]">{es ? "Preguntas frecuentes" : "Questions people search"}</Reveal>
        <div className="mt-8 divide-y divide-black/10 border-y border-black/10">
          {c.faq.map(([q, a], k) => (
            <div key={q}>
              <button onClick={() => setOpen(open === k ? -1 : k)} aria-expanded={open === k} className="flex w-full items-center justify-between gap-6 py-5 text-left text-[18px] font-semibold tracking-[-0.01em]">
                {q}<span className={`text-[24px] text-violet transition ${open === k ? "rotate-45" : ""}`}>+</span>
              </button>
              <motion.div initial={false} animate={{ height: open === k ? "auto" : 0, opacity: open === k ? 1 : 0 }} transition={{ duration: 0.4, ease }} className="overflow-hidden">
                <p className="pb-5 text-[16px] leading-[1.65] text-mute">{a}</p>
              </motion.div>
            </div>
          ))}
        </div>
        <p className="mt-6 rounded-[16px] bg-paper p-5 text-[13px] leading-[1.6] text-mute">
          {es ? "Borrador para revisión de LootRush: confirmar la disponibilidad en el país y la cobertura de cada riel antes de publicar." : "Draft for LootRush's review: confirm country availability and rail coverage before publishing."}{" "}
          LootRush (Smelt Technologies Inc.) and LootPay LLC are technology layers; virtual accounts, transfers, card issuing and other regulated services are provided by independent licensed partners. Your existing compliance footer would sit on every page unchanged.
        </p>
      </section>
      <section className="mx-auto max-w-[1240px] px-5 pb-20 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[28px] bg-violet p-8 text-white sm:flex-row sm:items-center sm:p-12">
          <h2 className="max-w-[560px] text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.05] tracking-[-0.04em]">{es ? `Abre tu cuenta desde ${c.country}.` : `Open your account from ${c.country}.`}</h2>
          <a href={SITE} className={`${B} ${SZ} ${WHITE}`}>{c.cta}</a>
        </div>
        <p className="mt-6 text-[14px] text-mute">{es ? "Otros corredores:" : "Other corridors:"} {CORRIDORS.filter((x) => x.slug !== c.slug).map((x, k) => <span key={x.slug}>{k ? " · " : " "}<a href={`/get-paid-in-usd/${x.slug}/`} className="text-violet underline underline-offset-2">{x.short}</a></span>)} &middot; <a href="/" className="text-violet underline underline-offset-2">{es ? "Todos" : "All"}</a></p>
      </section>
    </>
  );
}

function Me() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 pb-24 sm:px-8">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <Reveal className="rounded-[28px] bg-paper p-8 sm:p-10">
          <h3 className="text-[clamp(26px,3vw,38px)] font-bold leading-[1.05] tracking-[-0.03em]">Why this page</h3>
          <p className="mt-4 text-[17px] leading-[1.65] text-mute">I&rsquo;m the person lootrush.com is written for: I live in India and want to be paid in USD. People like me search by country and language. Today there&rsquo;s nothing for that search to land on, and the fix is a template plus a sitemap, not a redesign. These pages are prerendered React; the sitemap and robots.txt on this site are generated by the build.</p>
        </Reveal>
        <Reveal delay={0.08} className="rounded-[28px] bg-void p-8 text-white sm:p-10">
          <h3 className="text-[clamp(26px,3vw,38px)] font-bold leading-[1.05] tracking-[-0.03em]">I&rsquo;m Dhruv.</h3>
          <p className="mt-4 text-[16px] leading-[1.6] text-white/70">5 years with TypeScript, React, Next.js and Node, 2 years of SEO, and paid ads. Remote, and I can join immediately.</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href="https://dhruvpaleja.vercel.app" className={`${B} h-12 px-6 text-[15px] ${VIOLET}`}>See my work</a>
            <a href={REPO} className={`${B} h-12 px-6 text-[15px] ${GHOST}`}>This site&rsquo;s code</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function App({ route = "/" }) {
  useSmoothScroll();
  const c = CORRIDORS.find((x) => route.includes(`/${x.slug}/`));
  return (
    <>
      <ConceptStrip />
      <Nav route={route} />
      <main>
        <Hero c={c} />
        {c ? <Corridor c={c} /> : <><Marquee /><Sitemap /><Pages /></>}
        <Me />
      </main>
      <footer className="mx-auto max-w-[1240px] border-t border-black/10 px-5 py-10 text-[13px] leading-[1.6] text-mute sm:px-8">
        Unsolicited concept by <a href="https://dhruvpaleja.vercel.app" className="underline underline-offset-2">Dhruv Paleja</a>, not affiliated with LootRush, Smelt Technologies Inc. or LootPay LLC. Not a financial service: buttons lead to lootrush.com. Photos, logo mark and product claims come from lootrush.com. Checked 6 Dec 2026.
      </footer>
    </>
  );
}
