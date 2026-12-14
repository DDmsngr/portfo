import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Menu, Phone, Plus, X } from 'lucide-react';

import { PROJECTS, DEMOS, FAQ, SHOTS, IMGS } from './data';
import { scrollState } from './scrollState';

const openContact = (e) => { if (e) e.preventDefault(); window.dispatchEvent(new CustomEvent('openContact')); };
const openPrivacy = (e) => { if (e) e.preventDefault(); window.dispatchEvent(new CustomEvent('openPrivacy')); };

const NAV = [['Проекты', '#cases'], ['Услуги', '#services'], ['Опыт', '#experience'], ['Продукты', '#chawo']];

const STACK = ['React', 'TypeScript', 'Tailwind', 'Flutter', 'Dart', 'Android', 'Supabase', 'Postgres', 'PWA', 'GitHub Actions', 'Лендинги', 'CRM', 'Дашборды'];

const AUDIENCE = [
  { label: 'Малый бизнес', title: 'Сайт, который принимает заявки', text: 'Отвечает на частые вопросы, показывает товар, собирает заявки. Вы в это время работаете.' },
  { label: 'Производство', title: 'Цех знаю не по картинкам', text: 'Восемь лет с ЧПУ. Учёт, отчёты, автоматизация: термины объяснять не нужно, сразу к делу.', dark: true },
  { label: 'Частные специалисты', title: 'Косметологи, юристы, тренеры', text: 'Визитка на одну-две страницы: кто вы, чем занимаетесь, как записаться. Без лишнего.' },
  { label: 'Стартапы и продукты', title: 'Беру техническую часть', text: 'MVP, веб-приложение или Android. Сначала выясняю, что нужно в первую очередь, потом делаю.' },
];

const SERVICES = [
  { n: '01', t: 'Лендинги', p: 'от 25 000 ₽', d: '2–3 дня. Одна страница, одна задача' },
  { n: '02', t: 'Корпоративные сайты', p: 'от 80 000 ₽', d: 'Несколько страниц, каталог, админка для контента' },
  { n: '03', t: 'Мобильные приложения', p: 'от 400 000 ₽', d: 'Android на Flutter, сборка и обновления через CI' },
  { n: '04', t: 'Веб-приложения', p: 'от 350 000 ₽', d: 'CRM, личные кабинеты, дашборды' },
];

const PROCESS = [
  { n: '01', t: 'Бриф', d: '1–2 дня. Созвон: выясняю, что должно получиться, и записываю.' },
  { n: '02', t: 'Прототип', d: '3–7 дней. Кликабельный макет, чтобы поправить всё до того, как написан код.' },
  { n: '03', t: 'Разработка', d: 'Каждую неделю видео с демо. Задачи в общем списке.' },
  { n: '04', t: 'Запуск', d: 'Проверка и выкладка. 30 дней после запуска правки бесплатно.' },
];

const Label = ({ children, className = '' }) => (
  <span className={`text-[13px] font-medium ${className}`}>{children}</span>
);

const H2 = ({ children, className = '' }) => (
  <h2 className={`font-display font-extrabold uppercase leading-[0.95] tracking-tight text-[clamp(30px,6vw,92px)] ${className}`}>{children}</h2>
);

// ─── шапка: белый текст с difference читается и на тёмном hero, и на светлых блоках
function Header({ onMenu, menuOpen }) {
  return (
    <header className="fixed inset-x-0 top-0 z-[80] flex items-center justify-between border-b border-white/10 bg-ink px-5 py-5 text-white md:px-[5vw]">
      <a href="#" className="font-display text-sm font-extrabold tracking-wide">AE <span className="text-amber-300">/</span></a>
      <nav aria-label="Основное меню" className="hidden gap-9 text-[11px] font-medium uppercase tracking-[0.14em] md:flex">
        {NAV.map(([n, h]) => <a key={n} href={h} className="transition-opacity hover:opacity-60">{n}</a>)}
      </nav>
      <button type="button" onClick={openContact} className="hidden text-[11px] font-medium uppercase tracking-[0.14em] transition-opacity hover:opacity-60 md:block">
        Обсудить проект
      </button>
      <button type="button" onClick={onMenu} aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={menuOpen} className="md:hidden">
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
    </header>
  );
}

function MobileMenu({ close }) {
  return (
    <div role="dialog" aria-modal="true" aria-label="Меню" className="fixed inset-0 z-[70] flex flex-col justify-center gap-1 bg-ink px-8 text-white md:hidden">
      {NAV.map(([n, h]) => (
        <a key={n} href={h} onClick={close} className="border-b border-white/10 py-3 font-display text-4xl font-extrabold uppercase">{n}</a>
      ))}
      <button type="button" onClick={() => { close(); openContact(); }} className="mt-8 bg-white py-4 text-sm font-bold uppercase tracking-wider text-ink">
        Обсудить проект
      </button>
    </div>
  );
}

function Drawing() {
  return (
    <svg viewBox="0 0 540 540" aria-hidden="true" className="w-full">
      <defs>
        <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M30 0H0V30" fill="none" stroke="#ffffff22" />
        </pattern>
        <linearGradient id="edge" x2="1" y2="1">
          <stop stopColor="#fff8d8"/><stop offset=".45" stopColor="#d99a31"/>
          <stop offset=".72" stopColor="#ffe59b"/><stop offset="1" stopColor="#986422"/>
        </linearGradient>
      </defs>
      <rect width="540" height="540" fill="url(#grid)" />
      <g fill="none" stroke="#ffffff55" strokeDasharray="5 6">
        <circle cx="270" cy="270" r="240"/>
        <path d="M0 270H540M270 0V540"/>
      </g>
      <g transform="translate(270 270) rotate(34)">
        {Array.from({ length: 65 }, (_, i) => (
          <g key={i} transform={`translate(0 ${118-i*3.7}) scale(1 .56) rotate(${i*1.65})`} stroke="url(#edge)" strokeWidth="1.6" fill="#121211">
            <path fillRule="evenodd" d="M-112 -164H112Q164 -164 164 -112V112Q164 164 112 164H-112Q-164 164 -164 112V-112Q-164 -164 -112 -164Z M-82 0a82 82 0 1 0 164 0a82 82 0 1 0 -164 0"/>
          </g>
        ))}
      </g>
      <path d="M345 145L450 40H520M170 395L65 500H20" stroke="#ffda86" fill="none"/>
      <g fill="#ffda86" fontSize="13" className="font-mono">
        <circle cx="345" cy="145" r="4"/><circle cx="170" cy="395" r="4"/>
        <text x="452" y="32">Ø 164</text><text x="20" y="522">105.6°</text>
      </g>
    </svg>
  );
}

function Hero() {
  return (
    <section className="grid min-h-[100svh] items-center gap-6 overflow-hidden bg-ink px-5 pb-8 pt-28 text-paper md:grid-cols-[55%_45%] md:gap-0 md:px-[5vw] md:pb-16">
      <div className="relative z-10">
        <p className="mb-7 font-mono text-xs uppercase tracking-[.13em] text-amber-300 md:text-sm">Инженер цифровых продуктов</p>
        <h1 className="font-display text-[10.5vw] font-bold uppercase leading-[1.05] tracking-[-.02em] md:text-[5.65vw]">Алексей<br/>Евтушенко</h1>
        <p className="mt-7 max-w-[24em] text-lg leading-snug text-paper/75 md:text-[clamp(18px,1.7vw,32px)]">Проектирую и создаю сайты, приложения и системы автоматизации.</p>
        <div className="mt-9 flex flex-wrap items-center gap-6 text-sm font-semibold">
          <button onClick={openContact} className="flex items-center gap-3 bg-amber-300 px-4 py-4 text-ink transition hover:bg-amber-200">Обсудить проект <ArrowUpRight size={17}/></button>
          <a href="#cases" className="flex items-center gap-2 hover:text-amber-300">Проекты <ArrowRight className="rotate-90" size={16}/></a>
        </div>
      </div>
      <Drawing />
    </section>
  );
}

function ChaWoFrame({ navigate }) {
  const p = PROJECTS.find((x) => x.id === 'chawo');
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y1 = useTransform(scrollYProgress, [0, 1], [90, -90]);
  const y2 = useTransform(scrollYProgress, [0, 1], [160, -160]);
  const y3 = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const phones = [
    { src: '/projects/chawo-flow.jpg', alt: 'ChaWo: лента Flow', left: '0%', top: '12%', y: y1, rotate: -6 },
    { src: '/projects/chawo-chats.jpg', alt: 'ChaWo: чаты', left: '30%', top: '0%', y: y2, rotate: 0 },
    { src: '/projects/chawo-profile.jpg', alt: 'ChaWo: профиль', left: '60%', top: '16%', y: y3, rotate: 6 },
  ];
  return (
    <section ref={ref} id="chawo" className="relative overflow-hidden bg-chawo text-white">
      <div className="mx-auto grid min-h-screen max-w-[1500px] items-center gap-12 px-5 py-24 md:px-8 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <h2 className="font-display font-extrabold leading-[0.85] tracking-tight text-[clamp(60px,11.5vw,210px)]">ChaWo</h2>
          <p className="mt-4 text-[15px] font-medium text-white/85">Флагманский проект</p>
          <p className="mt-6 max-w-md font-display text-[clamp(18px,2vw,26px)] font-bold uppercase leading-tight">{p.subtitle}</p>
          <p className="mt-5 max-w-md text-[16px] leading-relaxed text-ink">{p.desc}</p>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-ink/25 pt-6 text-ink">
            {[['Flutter', 'Supabase'], ['Петербург', 'пилот'], ['Всё моё', 'клиент, сервер, CI']].map(([a, b]) => (
              <div key={a}>
                <dt className="font-display text-[15px] font-extrabold uppercase leading-tight">{a}</dt>
                <dd className="mt-1 text-[12px] leading-snug opacity-75">{b}</dd>
              </div>
            ))}
          </dl>

          <button type="button" onClick={() => navigate('chawo')} className="group mt-10 inline-flex items-center gap-3 bg-ink px-8 py-5 text-[12px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-white hover:text-ink">
            Открыть сайт <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </div>

        <div className="relative mx-auto h-[520px] w-full max-w-[640px] sm:h-[680px] lg:h-[780px]">
          {phones.map((ph) => (
            <motion.img
              key={ph.src}
              src={ph.src}
              alt={ph.alt}
              width="468"
              height="1013"
              loading="lazy"
              style={{ y: ph.y, left: ph.left, top: ph.top, rotate: ph.rotate }}
              className="absolute w-[38%] rounded-[26px] shadow-[0_30px_70px_-20px_rgb(var(--ink)/0.55)] ring-1 ring-white/30"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Intro({ navigate }) {
  return (
    <section id="experience" className="grid gap-8 px-5 py-24 md:grid-cols-[1fr_2fr] md:px-[5vw] md:py-36">
      <h2 className="font-mono text-sm uppercase tracking-widest">Инженерный опыт</h2>
      <div>
        <p className="font-display text-[clamp(22px,2.7vw,48px)] font-bold leading-tight">Восемь лет я работал со станками с ЧПУ. Там ошибка в программе может стоить целой заготовки.</p>
        <p className="mt-7 max-w-2xl text-lg text-ink/75">Привычку проверять всё до запуска я перенёс в разработку. Сегодня пишу приложения на Flutter, создаю веб-сервисы на React и исследую, как меняется поведение моделей машинного обучения.</p>
        <div className="mt-8 flex flex-wrap gap-7">
          <button onClick={() => navigate('cnc')} className="border-b border-ink">Демо для производства ↗</button>
          <a className="border-b border-ink" href="#certificates">Сертификаты ↓</a>
        </div>
      </div>
    </section>
  );
}

function Ticker() {
  const row = [...STACK, ...STACK];
  return (
    <div className="overflow-hidden border-y border-ink bg-paper py-4" aria-hidden="true">
      <div className="flex w-max gap-10" style={{ animation: 'marquee 40s linear infinite' }}>
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-[clamp(18px,2.4vw,32px)] font-extrabold uppercase">
            {w} <span className="text-gold">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Projects({ navigate }) {
  const items = PROJECTS.filter(p => !p.flagship);
  const open = p => p.url ? window.open(p.url, '_blank', 'noopener') : navigate(p.id);
  return (
    <section id="cases" className="px-5 py-24 md:px-[5vw]">
      <div className="mb-12 flex items-end justify-between">
        <H2>Проекты</H2>
        <a href="#chawo" className="hidden border-b border-ink font-mono sm:block">К продукту ChaWo ↓</a>
      </div>
      <div className="grid gap-x-6 gap-y-12 md:grid-cols-2">
        {items.filter(p => SHOTS[p.id]).map(p => (
          <button key={p.id} onClick={() => open(p)} className="group text-left">
            <div className="aspect-[8/5] overflow-hidden bg-ink">
              <img src={SHOTS[p.id]} alt="" loading="lazy" className="size-full object-cover object-top motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"/>
            </div>
            <h3 className="mt-5 flex items-center justify-between font-display text-xl font-bold lg:text-3xl">{p.title}<ArrowUpRight/></h3>
            <p className="mt-2 text-ink/70">{p.subtitle}</p>
          </button>
        ))}
      </div>
      <div className="mt-16 divide-y divide-ink/25 border-y border-ink/25">
        {items.filter(p => !SHOTS[p.id]).map(p => (
          <button key={p.id} onClick={() => open(p)} className="grid w-full grid-cols-[1fr_auto] items-center gap-2 py-7 text-left hover:bg-black/5 md:grid-cols-[1fr_1fr_1fr_auto]">
            <span className="font-display text-xl font-bold">{p.title}</span>
            <span className="col-start-1 text-ink/70 md:col-auto">{p.subtitle}</span>
            <span className="hidden font-mono text-xs md:block">{p.tag}</span>
            <ArrowUpRight className="col-start-2 row-start-1 md:col-start-4"/>
          </button>
        ))}
      </div>
    </section>
  );
}

function Audience() {
  return (
    <section className="px-5 pb-24 md:px-8 md:pb-36">
      <div className="mx-auto max-w-[1500px]">
        <H2>С кем работаю</H2>
        <p className="mt-5 max-w-md text-[15px] text-ink/65">Задачи у всех разные. Берусь, когда понимаю, что в итоге должно получиться.</p>
        <div className="mt-12 grid border border-ink/20 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCE.map((a, i) => (
            <div key={i} className={`p-7 ${a.dark ? 'bg-ink text-white' : ''} ${i ? 'border-t border-ink/20 sm:border-t-0 sm:border-l' : ''}`}>
              <Label className={a.dark ? 'text-gold' : 'text-ink/55'}>{a.label}</Label>
              <h3 className="mt-6 font-display text-[19px] font-bold uppercase leading-snug">{a.title}</h3>
              <p className={`mt-4 text-[14px] leading-relaxed ${a.dark ? 'text-white/70' : 'text-ink/65'}`}>{a.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Certificates() {
  return (
    <section id="certificates" className="scroll-mt-24 px-5 pb-24 md:px-8 md:pb-36">
      <div className="mx-auto max-w-[1500px]">
        <H2>Сертификаты</H2>
        <div className="mt-12 grid items-center gap-8 border border-ink/20 p-5 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:gap-12 md:p-8">
          <a href="/certs/it-volunteer.pdf" target="_blank" rel="noopener" className="block bg-ink">
            <img
              src="/certs/it-volunteer.jpg"
              alt="Сертификат IT-Волонтёр об успешном выполнении проекта, Алексей Евтушенко"
              width="1200"
              height="849"
              loading="lazy"
              className="block h-auto w-full"
            />
          </a>
          <div>
            <p className="text-[14px] text-ink/60">IT-Волонтёр, 19 ноября 2026</p>
            <h3 className="mt-4 font-display text-[clamp(22px,2.4vw,34px)] font-bold leading-tight">
              Обезличенная структура учёта метрик психологической помощи для НКО
            </h3>
            <p className="mt-4 break-all text-[13px] text-ink/60">Код проверки: cert_1795090804446_ts7b7dg0</p>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4 text-[15px] font-semibold">
              <a href="/certs/it-volunteer.pdf" target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4">
                Открыть PDF <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="scroll-mt-24 px-5 pb-24 md:px-8 md:pb-36">
      <div className="mx-auto max-w-[1500px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <H2>Что делаю</H2>
          </div>
          <p className="max-w-xs text-[14px] text-ink/65">От первого разговора до выкладки в сеть. После запуска тоже на связи.</p>
        </div>
        <div className="mt-14 border-b border-ink/20">
          {SERVICES.map((s) => (
            <div key={s.n} className="group grid items-baseline gap-2 border-t border-ink/20 px-0 py-7 transition-colors hover:bg-ink hover:text-paper md:grid-cols-[90px_minmax(0,1.5fr)_minmax(0,1fr)_170px] md:gap-8 md:px-5">
              <Label className="opacity-60">{s.n}</Label>
              <h3 className="font-display text-[clamp(20px,2.5vw,38px)] font-bold uppercase leading-tight">{s.t}</h3>
              <p className="text-[15px] opacity-65">{s.d}</p>
              <span className="whitespace-nowrap font-display text-[17px] font-bold md:text-right">{s.p}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Demos({ navigate }) {
  return (
    <section id="demos" className="px-5 pb-24 md:px-8 md:pb-36">
      <div className="mx-auto max-w-[1500px]">
        <H2>Примеры интерфейсов</H2>
        <p className="mt-5 text-[15px] text-ink/65">Клик открывает демо, по нему можно походить.</p>
        <div className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {DEMOS.map((d) => (
            <button key={d.id} type="button" onClick={() => navigate(d.id)} className="group relative aspect-[4/5] overflow-hidden bg-ink text-left text-white">
              <img src={d.img} alt="" loading="lazy" className="absolute inset-0 size-full object-cover brightness-[.7]" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 to-transparent" />
              <span className="absolute left-4 top-4 text-[13px] font-medium">{d.tag}</span>
              <span className="absolute inset-x-4 bottom-4 font-display text-[clamp(15px,1.6vw,22px)] font-bold uppercase leading-tight">{d.title}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="border-t border-ink bg-white px-5 py-24 md:px-8 md:py-36">
      <div className="mx-auto max-w-[1500px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <H2>Как я работаю</H2>
          </div>
          <p className="max-w-xs text-[14px] text-ink/65">Раз в неделю показываю, что получилось. Список задач у вас перед глазами.</p>
        </div>
        <div className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((s) => (
            <div key={s.n}>
              <div className="font-display text-[clamp(80px,10vw,150px)] font-extrabold leading-none text-transparent [-webkit-text-stroke:1.5px_rgb(var(--ink))]">{s.n}</div>
              <h3 className="mt-5 font-display text-xl font-bold uppercase">{s.t}</h3>
              <p className="mt-3 max-w-[16rem] text-[14px] leading-relaxed text-ink/65">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState(null);
  return (
    <section id="faq" className="px-5 py-24 md:px-8 md:py-36">
      <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <H2>Частые вопросы</H2>
        </div>
        <div className="border-b border-ink/20">
          {FAQ.map((f, i) => (
            <div key={i} className="border-t border-ink/20">
              <button type="button" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-6 py-6 text-left">
                <span className="font-display text-[clamp(16px,1.6vw,22px)] font-bold uppercase leading-snug">{f.q}</span>
                <Plus size={22} className={`shrink-0 transition-transform duration-300 ${open === i ? 'rotate-45' : ''}`} />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                    <p className="max-w-xl pb-6 text-[15px] leading-relaxed text-ink/70">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-ink px-5 py-28 text-white md:px-8 md:py-40">
      <div className="mx-auto max-w-[1500px]">
        <h2 className="font-display font-extrabold uppercase leading-[0.95] tracking-tight text-[clamp(32px,7.2vw,120px)]">
          Разберу вашу задачу<br />за 30 минут.<br /><span className="text-gold">Бесплатно.</span>
        </h2>
        <p className="mt-8 max-w-md text-[16px] leading-relaxed text-white/70">Задам вопросы, предложу решение и назову цену. Без шаблонных КП и трёх дней ожидания.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <button type="button" onClick={openContact} className="group inline-flex items-center gap-3 bg-white px-9 py-5 text-[12px] font-bold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-gold hover:text-white">
            Написать <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </button>
          <a href="tel:+79119254652" className="inline-flex items-center gap-3 border border-white/30 px-9 py-5 text-[12px] font-bold uppercase tracking-[0.12em] transition-colors hover:bg-white/10">
            <Phone size={15} /> +7 911 925 46 52
          </a>
        </div>
        <p className="mt-6 text-[13px] text-white/65">Обычно отвечаю в течение 2 часов. Работаю с малым бизнесом, частными специалистами и производственными компаниями.</p>
        <p className="mt-4 max-w-md text-[12px] leading-relaxed text-white/60">
          Нажимая кнопку, вы даёте согласие на обработку персональных данных в&nbsp;соответствии с&nbsp;
          <a href="#" onClick={openPrivacy} className="underline underline-offset-2">Политикой конфиденциальности</a>.
        </p>
      </div>
      <div className="mx-auto mt-24 flex max-w-[1500px] flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-[13px] text-white/60">
        <span>© 2026 Алексей Евтушенко</span>
        <a href="#" onClick={openPrivacy} className="hover:text-white">Политика конфиденциальности</a>
      </div>
    </section>
  );
}

export default function HomeView({ navigate }) {
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    if (scrollState.id) {
      const id = scrollState.id;
      scrollState.id = null;
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
    }
  }, []);

  return (
    <div className="bg-paper font-sans text-ink">
      <a href="#main" className="skip-link">К содержимому</a>
      <Header onMenu={() => setMenu((v) => !v)} menuOpen={menu} />
      {menu && <MobileMenu close={() => setMenu(false)} />}
      <main id="main">
        <Hero />
        <Projects navigate={navigate} />
        <ChaWoFrame navigate={navigate} />
        <Intro navigate={navigate} />
        <Ticker />
        <Audience />
        <Certificates />
        <Services />
        <Demos navigate={navigate} />
        <Process />
        <Faq />
        <Contact />
      </main>
    </div>
  );
}
