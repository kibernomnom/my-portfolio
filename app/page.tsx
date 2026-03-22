"use client";

import React, { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Code2,
  Coffee,
  Globe,
  Layers3,
  Mail,
  Menu,
  MessageCircle,
  MoonStar,
  Rocket,
  Server,
  Settings2,
  ShieldCheck,
  Sparkles,
  Star,
  Workflow,
  X,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const profilePhoto =
  "https://agknmcrabhgeiucuquzj.supabase.co/storage/v1/object/public/images/8057a7fe-758a-4601-a628-53369e3eaf91.jpg";

const navItems = [
  { id: "home", labelRu: "Главная", labelEn: "Home" },
  { id: "services", labelRu: "Услуги", labelEn: "Services" },
  { id: "skills", labelRu: "Навыки", labelEn: "Skills" },
  { id: "system", labelRu: "Система", labelEn: "Process" },
  { id: "projects", labelRu: "Проекты", labelEn: "Projects" },
  { id: "contact", labelRu: "Контакты", labelEn: "Contact" },
];

const services = [
  {
    icon: Globe,
    titleRu: "Сайты под заказ",
    titleEn: "Custom websites",
    descRu:
      "Делаю современные сайты и лендинги, которые красиво выглядят, быстро работают и помогают привлекать клиентов.",
    descEn:
      "I build modern websites and landing pages that look premium, load fast, and help businesses attract clients.",
  },
  {
    icon: Bot,
    titleRu: "ИИ-агенты для бизнеса",
    titleEn: "AI agents for business",
    descRu:
      "Внедряю ИИ-ассистентов и агентов для автоматизации задач, обработки заявок, общения с клиентами и внутренней рутины.",
    descEn:
      "I implement AI assistants and agents to automate tasks, handle leads, communicate with clients, and streamline internal workflows.",
  },
  {
    icon: Code2,
    titleRu: "Веб и app-разработка",
    titleEn: "Web & app development",
    descRu:
      "Разрабатываю инструменты и приложения, которые упрощают работу, экономят время и делают процессы понятнее.",
    descEn:
      "I create tools and apps that simplify work, save time, and make everyday processes more efficient.",
  },
  {
    icon: Workflow,
    titleRu: "Автоматизация процессов",
    titleEn: "Workflow automation",
    descRu:
      "Соединяю сервисы, CRM, формы, боты и базы данных в единую систему без хаоса и лишних действий.",
    descEn:
      "I connect services, CRMs, forms, bots, and databases into one clean system with less friction and less manual work.",
  },
];

const skills = [
  {
    categoryRu: "Разработка",
    categoryEn: "Development",
    items: [
      "Landing Pages",
      "Corporate Websites",
      "Web Apps",
      "Responsive UI",
      "Frontend Architecture",
      "API Integration",
    ],
  },
  {
    categoryRu: "Автоматизация",
    categoryEn: "Automation",
    items: [
      "AI Agents",
      "Business Workflows",
      "Lead Handling",
      "CRM Automation",
      "Task Pipelines",
      "Form & Chat Integrations",
    ],
  },
  {
    categoryRu: "Системный подход",
    categoryEn: "System thinking",
    items: [
      "Audit",
      "Problem Mapping",
      "Solution Design",
      "Scalability",
      "Performance Focus",
      "Business Logic",
    ],
  },
  {
    categoryRu: "Коммуникация",
    categoryEn: "Communication",
    items: [
      "RU / EN Presentation",
      "Client Discovery",
      "Clear Documentation",
      "Iteration Cycles",
      "Transparent Delivery",
      "Result-oriented mindset",
    ],
  },
];

const processSteps = [
  {
    number: "01",
    titleRu: "Погружение в задачу",
    titleEn: "Deep dive into the problem",
    textRu:
      "Сначала я разбираюсь, где именно бизнес теряет время, клиентов или деньги. Мне важно понять не просто запрос, а реальную проблему за ним.",
    textEn:
      "First, I identify where the business is losing time, clients, or money. I focus on the real problem, not just the surface request.",
  },
  {
    number: "02",
    titleRu: "Проектирование решения",
    titleEn: "Solution design",
    textRu:
      "Далее собираю понятную систему: сайт, приложение, автоматизацию или ИИ-агента — в зависимости от цели и логики процесса.",
    textEn:
      "Then I design a clear system: a website, an app, automation flow, or an AI agent — depending on the goal and business logic.",
  },
  {
    number: "03",
    titleRu: "Разработка и интеграция",
    titleEn: "Build and integration",
    textRu:
      "После этого собираю рабочий продукт, подключаю нужные сервисы и делаю так, чтобы всё было не только красиво, но и полезно на практике.",
    textEn:
      "After that, I build the product, connect the required services, and make sure it is not only attractive but truly useful in practice.",
  },
  {
    number: "04",
    titleRu: "Оптимизация под результат",
    titleEn: "Optimization for results",
    textRu:
      "Финальный этап — довести решение до состояния, где оно реально облегчает работу, ускоряет процессы и выглядит профессионально.",
    textEn:
      "The final step is refining the solution until it genuinely reduces workload, speeds up processes, and feels premium.",
  },
];

const projectCards = [
  {
    titleRu: "Лендинги и сайты для услуг",
    titleEn: "Landing pages and service websites",
    textRu:
      "Продающие одностраничники и полноценные сайты с акцентом на доверие, стиль и конверсию.",
    textEn:
      "High-converting single-page sites and full websites focused on trust, style, and conversion.",
    tag: "Web",
  },
  {
    titleRu: "Приложения для упрощения работы",
    titleEn: "Apps that simplify work",
    textRu:
      "Внутренние инструменты, панели, сервисы и интерфейсы, которые уменьшают хаос и делают процессы быстрее.",
    textEn:
      "Internal tools, dashboards, services, and interfaces that reduce chaos and make workflows faster.",
    tag: "Apps",
  },
  {
    titleRu: "ИИ-автоматизация бизнеса",
    titleEn: "AI business automation",
    textRu:
      "Системы с ИИ-агентами для обработки запросов, маршрутизации задач и автоматизации коммуникации.",
    textEn:
      "Systems with AI agents for handling requests, routing tasks, and automating communication.",
    tag: "AI",
  },
];

const metrics = [
  { value: "RU/EN", labelRu: "Два языка сайта", labelEn: "Bilingual experience" },
  { value: "24/7", labelRu: "Логика автоматизации", labelEn: "Automation-first logic" },
  { value: "UI", labelRu: "Премиальный визуал", labelEn: "Premium interface feel" },
  { value: "AI", labelRu: "Внедрение агентов", labelEn: "Agent integration" },
];

const testimonials = [
  {
    quoteRu:
      "Не просто сделал красивый интерфейс, а собрал систему, которая реально упростила работу.",
    quoteEn:
      "Not just a nice interface — a real system that actually made work easier.",
    author: "Client Review",
  },
  {
    quoteRu:
      "Понравилось, что подход был не шаблонный: сначала разобрался в бизнесе, потом предложил решение.",
    quoteEn:
      "What stood out was the non-template approach: first understanding the business, then proposing the solution.",
    author: "Business Owner",
  },
  {
    quoteRu:
      "Сайт выглядит дорого, работает быстро и ощущается современно. Именно этого и хотелось.",
    quoteEn:
      "The website looks premium, feels modern, and performs fast. Exactly what we wanted.",
    author: "Brand Founder",
  },
];

const faqs = [
  {
    qRu: "Что ты можешь сделать для бизнеса?",
    qEn: "What can you build for a business?",
    aRu:
      "Сайт, приложение, автоматизацию процессов, ИИ-агента или целую связку инструментов под конкретную задачу.",
    aEn:
      "A website, an app, workflow automation, an AI agent, or an entire connected system built for a specific goal.",
  },
  {
    qRu: "Ты работаешь только с дизайном или с логикой тоже?",
    qEn: "Do you only handle design, or also the logic?",
    aRu:
      "И с дизайном, и с бизнес-логикой. Для меня важно, чтобы продукт был не только красивым, но и полезным.",
    aEn:
      "Both. I care about visual quality and business logic, so the product is not only beautiful but actually effective.",
  },
  {
    qRu: "Можно ли заказать просто сайт?",
    qEn: "Can I order just a website?",
    aRu:
      "Да. Можно заказать только сайт, только автоматизацию или комплексное решение под ключ.",
    aEn:
      "Yes. You can order only a website, only automation, or a full end-to-end solution.",
  },
  {
    qRu: "Ты можешь сделать двуязычный продукт?",
    qEn: "Can you build a bilingual product?",
    aRu:
      "Да, сайт или продукт может быть сразу адаптирован под русский и английский языки.",
    aEn:
      "Yes, the site or product can be built with both Russian and English from the start.",
  },
];

type Lang = "ru" | "en";

type LangProps = {
  lang: Lang;
};

type LangSetterProps = {
  lang: Lang;
  setLang: React.Dispatch<React.SetStateAction<Lang>>;
};

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string>(ids[0] ?? "");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { threshold: 0.35 }
      );
      observer.observe(el);
      observers.push(observer);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [ids]);

  return active;
}

function GlowOrb({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, delay }}
      className={`absolute rounded-full blur-3xl ${className}`}
    />
  );
}

function SectionHeading({
  badge,
  title,
  subtitle,
}: {
  badge: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
      >
        <Badge className="mb-4 border border-[#7a4e2c]/30 bg-[#f7eadb] px-4 py-1 text-[#6a3f1d] shadow-[0_0_30px_rgba(122,78,44,0.15)]">
          {badge}
        </Badge>
        <h2 className="text-3xl font-semibold tracking-tight text-[#4e2f16] md:text-5xl">
          {title}
        </h2>
        <p className="mt-5 text-base leading-7 text-[#7a5a44] md:text-lg">{subtitle}</p>
      </motion.div>
    </div>
  );
}

function FloatingCoffeeBeans() {
  const beans = useMemo(
    () =>
      new Array(18).fill(0).map((_, i) => ({
        id: i,
        left: `${5 + (i * 5.2) % 90}%`,
        top: `${(i * 11.3) % 100}%`,
        duration: 8 + (i % 5),
        delay: (i % 7) * 0.5,
        size: 8 + (i % 4) * 4,
        rotate: i * 17,
      })),
    []
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {beans.map((bean) => (
        <motion.div
          key={bean.id}
          className="absolute rounded-full border border-[#8a5a34]/30 bg-[#8a5a34]/10 backdrop-blur-[1px]"
          style={{
            width: bean.size,
            height: bean.size * 1.4,
            left: bean.left,
            top: bean.top,
            rotate: `${bean.rotate}deg`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.15, 0.28, 0.15],
          }}
          transition={{
            duration: bean.duration,
            delay: bean.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

function LanguagePill({ lang, setLang }: LangSetterProps) {
  return (
    <div className="inline-flex rounded-full border border-[#8a5a34]/20 bg-[#f9efe3]/90 p-1 shadow-[0_10px_35px_rgba(106,63,29,0.12)] backdrop-blur">
      {[
        { key: "ru" as Lang, label: "RU" },
        { key: "en" as Lang, label: "EN" },
      ].map((item) => (
        <button
          key={item.key}
          onClick={() => setLang(item.key)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
            lang === item.key
              ? "bg-[#6f4321] text-[#fdf7ef] shadow-[0_0_30px_rgba(111,67,33,0.35)]"
              : "text-[#7a5a44] hover:text-[#4e2f16]"
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

function Navbar({ lang, setLang }: LangSetterProps) {
  const [open, setOpen] = useState<boolean>(false);
  const activeSection = useActiveSection(navItems.map((item) => item.id));

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="fixed left-0 right-0 top-0 z-50 px-4 pt-4 md:px-8"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-[#8a5a34]/15 bg-[#fff8f1]/75 px-4 py-3 shadow-[0_10px_40px_rgba(90,56,30,0.12)] backdrop-blur-xl md:px-6">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#6f4321] text-[#fffaf5] shadow-[0_0_25px_rgba(111,67,33,0.4)]">
              <Coffee className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-semibold uppercase tracking-[0.28em] text-[#6a3f1d]">
                Portfolio
              </div>
              <div className="text-xs text-[#8d6b53]">Apps • Websites • AI</div>
            </div>
          </a>

          <nav className="hidden items-center gap-2 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-full px-4 py-2 text-sm transition-all ${
                  activeSection === item.id
                    ? "bg-[#6f4321] text-[#fffaf5] shadow-[0_0_30px_rgba(111,67,33,0.35)]"
                    : "text-[#6f533f] hover:bg-[#efe0d0] hover:text-[#4e2f16]"
                }`}
              >
                {lang === "ru" ? item.labelRu : item.labelEn}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <LanguagePill lang={lang} setLang={setLang} />
          </div>

          <button
            onClick={() => setOpen(true)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#8a5a34]/20 bg-[#fff7ef] text-[#6f4321] lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[#24150b]/50 backdrop-blur-md lg:hidden"
          >
            <motion.div
              initial={{ x: 280 }}
              animate={{ x: 0 }}
              exit={{ x: 280 }}
              transition={{ type: "spring", stiffness: 200, damping: 22 }}
              className="absolute right-0 top-0 h-full w-[88%] max-w-sm border-l border-[#8a5a34]/20 bg-[#fbf1e6] p-6 shadow-2xl"
            >
              <div className="mb-10 flex items-center justify-between">
                <div className="text-lg font-semibold text-[#4e2f16]">Menu</div>
                <button
                  onClick={() => setOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f2e3d3] text-[#6f4321]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mb-8">
                <LanguagePill lang={lang} setLang={setLang} />
              </div>
              <div className="flex flex-col gap-3">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className="rounded-2xl border border-[#8a5a34]/15 bg-[#fff8f1] px-4 py-4 text-[#5a3720] shadow-sm"
                  >
                    {lang === "ru" ? item.labelRu : item.labelEn}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Hero({ lang }: LangProps) {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <section id="home" className="relative overflow-hidden px-4 pb-16 pt-32 md:px-8 md:pb-24 md:pt-36">
      <FloatingCoffeeBeans />
      <GlowOrb className="left-[-80px] top-16 h-64 w-64 bg-[#c59562]/25" delay={0.1} />
      <GlowOrb className="right-[-70px] top-24 h-72 w-72 bg-[#7a4e2c]/20" delay={0.25} />
      <GlowOrb className="bottom-[-80px] left-[35%] h-72 w-72 bg-[#e4c4a3]/25" delay={0.35} />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
        <motion.div style={{ y: y1 }} className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#8a5a34]/20 bg-[#fff7ef]/90 px-4 py-2 text-sm text-[#6f4321] shadow-[0_0_30px_rgba(111,67,33,0.10)]"
          >
            <Sparkles className="h-4 w-4" />
            {lang === "ru"
              ? "Разработка сайтов, приложений и AI-автоматизация"
              : "Websites, apps, and AI-powered automation"}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-tight text-[#4e2f16] md:text-7xl xl:text-8xl"
          >
            {lang === "ru" ? (
              <>
                Я создаю
                <span className="block bg-gradient-to-r from-[#5a3417] via-[#8b5a31] to-[#b27a47] bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(139,90,49,0.2)]">
                  сайты, приложения
                </span>
                <span className="block">и системы с ИИ</span>
              </>
            ) : (
              <>
                I build
                <span className="block bg-gradient-to-r from-[#5a3417] via-[#8b5a31] to-[#b27a47] bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(139,90,49,0.2)]">
                  websites, apps,
                </span>
                <span className="block">and AI systems</span>
              </>
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="mt-8 max-w-2xl text-lg leading-8 text-[#70553f] md:text-xl"
          >
            {lang === "ru"
              ? "Я разрабатываю решения для облегчения работы и жизни: от стильных сайтов до инструментов и автоматизаций для бизнеса. Также внедряю ИИ-агентов, которые помогают ускорять процессы, снижать рутину и усиливать результат."
              : "I develop solutions that make work and life easier — from premium websites to custom tools and automation systems for business. I also implement AI agents that reduce routine, speed up operations, and improve results."}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <a href="#contact">
              <Button className="h-14 rounded-full bg-[#6f4321] px-8 text-base text-[#fffaf5] shadow-[0_0_35px_rgba(111,67,33,0.35)] hover:bg-[#5f391b]">
                {lang === "ru" ? "Обсудить проект" : "Discuss a project"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </a>
            <a href="#services">
              <Button
                variant="outline"
                className="h-14 rounded-full border-[#8a5a34]/25 bg-[#fffaf5]/60 px-8 text-base text-[#5a3720] hover:bg-[#f3e5d7]"
              >
                {lang === "ru" ? "Посмотреть возможности" : "Explore capabilities"}
              </Button>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="mt-12 grid max-w-3xl grid-cols-2 gap-4 md:grid-cols-4"
          >
            {metrics.map((item) => (
              <div
                key={item.value}
                className="rounded-3xl border border-[#8a5a34]/15 bg-[#fffaf5]/75 p-5 shadow-[0_15px_40px_rgba(95,57,27,0.08)] backdrop-blur"
              >
                <div className="text-2xl font-semibold text-[#5a3417] md:text-3xl">{item.value}</div>
                <div className="mt-2 text-sm leading-6 text-[#856650]">
                  {lang === "ru" ? item.labelRu : item.labelEn}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div style={{ y: y2 }} className="relative z-10 mx-auto w-full max-w-xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative rounded-[2rem] border border-[#8a5a34]/15 bg-[#fff8f1]/70 p-4 shadow-[0_20px_80px_rgba(90,56,30,0.18)] backdrop-blur-xl"
          >
            <div className="absolute right-4 top-4 z-20 max-w-[calc(100%-2rem)] md:right-5 md:top-5 rounded-2xl border border-[#8a5a34]/20 bg-[#6f4321] px-4 py-3 text-[#fff8f1] shadow-[0_0_35px_rgba(111,67,33,0.38)]">
              <div className="text-xs uppercase tracking-[0.28em] text-[#f4dfca]">
                {lang === "ru" ? "Фокус" : "Focus"}
              </div>
              <div className="mt-1 pr-2 text-sm font-medium leading-5 sm:pr-6">
                {lang === "ru" ? "Automation + Design + AI" : "Automation + Design + AI"}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[1.7rem] bg-gradient-to-b from-[#e7ceb3] to-[#c69a6d] p-[1px]">
              <div className="relative overflow-hidden rounded-[1.65rem] bg-[#e9d3bc]">
                <img
                  src={profilePhoto}
                  alt="Portfolio portrait"
                  className="h-[540px] w-full object-cover md:h-[680px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2c160a]/35 via-transparent to-[#fff0]/10" />
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <div className="rounded-[1.6rem] border border-white/15 bg-[#341c0d]/55 p-5 text-[#fff8f1] backdrop-blur-md">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <div className="text-xs uppercase tracking-[0.25em] text-[#e6c8aa]">
                          {lang === "ru" ? "Специализация" : "Specialization"}
                        </div>
                        <div className="mt-2 text-xl font-semibold md:text-2xl">
                          {lang === "ru" ? "Цифровые решения под результат" : "Digital solutions built for results"}
                        </div>
                      </div>
                      <div className="hidden h-12 w-12 items-center justify-center rounded-full bg-[#f5dec6]/15 md:flex">
                        <Rocket className="h-6 w-6 text-[#f8e8d8]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="mt-6 grid gap-4 sm:grid-cols-2"
          >
            <Card className="rounded-[1.75rem] border-[#8a5a34]/15 bg-[#fffaf6]/80 shadow-[0_15px_45px_rgba(90,56,30,0.10)]">
              <CardContent className="p-6">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#6f4321] text-[#fff8f1] shadow-[0_0_25px_rgba(111,67,33,0.3)]">
                  <Zap className="h-5 w-5" />
                </div>
                <div className="text-lg font-semibold text-[#4e2f16]">
                  {lang === "ru" ? "Быстрые системы" : "Fast systems"}
                </div>
                <p className="mt-2 text-sm leading-6 text-[#805f49]">
                  {lang === "ru"
                    ? "Собираю решения, которые ускоряют процессы и убирают лишние шаги."
                    : "I build solutions that speed up processes and remove unnecessary steps."}
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-[1.75rem] border-[#8a5a34]/15 bg-[#fffaf6]/80 shadow-[0_15px_45px_rgba(90,56,30,0.10)]">
              <CardContent className="p-6">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#6f4321] text-[#fff8f1] shadow-[0_0_25px_rgba(111,67,33,0.3)]">
                  <MoonStar className="h-5 w-5" />
                </div>
                <div className="text-lg font-semibold text-[#4e2f16]">
                  {lang === "ru" ? "Премиальный стиль" : "Premium feel"}
                </div>
                <p className="mt-2 text-sm leading-6 text-[#805f49]">
                  {lang === "ru"
                    ? "Дизайн должен не просто нравиться, а вызывать доверие и ощущение уровня."
                    : "Design should not only look good — it should build trust and feel premium."}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="mt-14 flex justify-center"
      >
        <a
          href="#services"
          className="group flex flex-col items-center gap-2 text-sm text-[#7f614b]"
        >
          <span>{lang === "ru" ? "Прокрутить ниже" : "Scroll down"}</span>
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#8a5a34]/15 bg-[#fff7ef]/80 transition-all group-hover:shadow-[0_0_30px_rgba(111,67,33,0.2)]">
            <ChevronDown className="h-5 w-5 text-[#6f4321]" />
          </div>
        </a>
      </motion.div>
    </section>
  );
}

function Services({ lang }: LangProps) {
  return (
    <section id="services" className="px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          badge={lang === "ru" ? "Что я делаю" : "What I do"}
          title={lang === "ru" ? "Услуги и направления" : "Services and focus areas"}
          subtitle={
            lang === "ru"
              ? "Я работаю на стыке разработки, дизайна, автоматизации и ИИ. Моя цель — собирать цифровые решения, которые приносят реальную пользу, а не просто красиво смотрятся."
              : "I work at the intersection of development, design, automation, and AI. My goal is to create digital solutions that bring real value, not just visual appeal."
          }
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.titleEn}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: index * 0.08 }}
              >
                <Card className="group h-full rounded-[2rem] border-[#8a5a34]/15 bg-[#fffaf5]/75 shadow-[0_16px_50px_rgba(90,56,30,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_65px_rgba(90,56,30,0.15)]">
                  <CardContent className="p-7">
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-[1.2rem] bg-[#6f4321] text-[#fff8f1] shadow-[0_0_32px_rgba(111,67,33,0.28)] transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_42px_rgba(111,67,33,0.4)]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-semibold text-[#4e2f16]">
                      {lang === "ru" ? service.titleRu : service.titleEn}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-[#7d5f48] md:text-base">
                      {lang === "ru" ? service.descRu : service.descEn}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Skills({ lang }: LangProps) {
  return (
    <section id="skills" className="px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          badge={lang === "ru" ? "Навыки" : "Skills"}
          title={lang === "ru" ? "Мои сильные стороны" : "What I am strong at"}
          subtitle={
            lang === "ru"
              ? "Я не ограничиваюсь одной ролью. Для меня важен весь путь: от идеи и логики до интерфейса, интеграций и финального результата."
              : "I do not think in a single-role mindset. I care about the full path: idea, logic, interface, integrations, and the final business outcome."
          }
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {skills.map((group, index) => (
            <motion.div
              key={group.categoryEn}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: index * 0.07 }}
            >
              <Card className="rounded-[2rem] border-[#8a5a34]/15 bg-[#fffaf6]/80 shadow-[0_16px_50px_rgba(90,56,30,0.08)]">
                <CardContent className="p-7 md:p-8">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f2dfcb] text-[#6f4321]">
                      <Layers3 className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-[#4e2f16]">
                        {lang === "ru" ? group.categoryRu : group.categoryEn}
                      </h3>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {group.items.map((item, i) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.35, delay: i * 0.03 }}
                      >
                        <Badge className="rounded-full border border-[#8a5a34]/20 bg-[#fff3e7] px-4 py-2 text-[#6d4a30] shadow-[0_8px_20px_rgba(106,63,29,0.06)]">
                          {item}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SystemSection({ lang }: LangProps) {
  return (
    <section id="system" className="relative px-4 py-20 md:px-8 md:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(155,104,58,0.08),transparent_40%)]" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          badge={lang === "ru" ? "Моя система" : "My process"}
          title={lang === "ru" ? "Как я подхожу к работе" : "How I approach the work"}
          subtitle={
            lang === "ru"
              ? "Я не делаю просто ‘сайт’ или ‘бота’. Я строю систему под задачу: понятную, красивую, продуманную и ориентированную на реальный эффект."
              : "I do not just build ‘a website’ or ‘a bot’. I design a full system around the problem: clear, elegant, thoughtful, and result-driven."
          }
        />

        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
          {processSteps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
            >
              <Card className="group h-full rounded-[2rem] border-[#8a5a34]/15 bg-[#fffaf6]/85 shadow-[0_16px_50px_rgba(90,56,30,0.08)] transition-all duration-300 hover:shadow-[0_20px_65px_rgba(90,56,30,0.14)]">
                <CardContent className="p-7">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="text-4xl font-semibold tracking-tight text-[#6f4321]/25">
                      {step.number}
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#6f4321] text-[#fff8f1] shadow-[0_0_30px_rgba(111,67,33,0.28)]">
                      {index === 0 && <Briefcase className="h-5 w-5" />}
                      {index === 1 && <Settings2 className="h-5 w-5" />}
                      {index === 2 && <Server className="h-5 w-5" />}
                      {index === 3 && <ShieldCheck className="h-5 w-5" />}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-[#4e2f16]">
                    {lang === "ru" ? step.titleRu : step.titleEn}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[#7e5f49] md:text-base">
                    {lang === "ru" ? step.textRu : step.textEn}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectShowcase({ lang }: LangProps) {
  return (
    <section id="projects" className="px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          badge={lang === "ru" ? "Направления проектов" : "Project directions"}
          title={lang === "ru" ? "Что можно реализовать" : "What can be built"}
          subtitle={
            lang === "ru"
              ? "Ниже — типы решений, которые я могу создать под ваш запрос. Это может быть отдельный продукт или часть более крупной системы."
              : "Below are examples of solution types I can create for your needs. They can be standalone products or part of a larger ecosystem."
          }
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {projectCards.map((project, index) => (
            <motion.div
              key={project.titleEn}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
            >
              <Card className="group relative h-full overflow-hidden rounded-[2rem] border-[#8a5a34]/15 bg-[#fffaf6]/85 shadow-[0_16px_50px_rgba(90,56,30,0.08)]">
                <div className="absolute right-5 top-5 rounded-full border border-[#8a5a34]/15 bg-[#f5e6d7] px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-[#6f4321]">
                  {project.tag}
                </div>
                <CardContent className="relative p-8">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-[1.2rem] bg-[#6f4321] text-[#fff8f1] shadow-[0_0_35px_rgba(111,67,33,0.3)]">
                    {project.tag === "Web" && <Globe className="h-6 w-6" />}
                    {project.tag === "Apps" && <Code2 className="h-6 w-6" />}
                    {project.tag === "AI" && <Bot className="h-6 w-6" />}
                  </div>
                  <h3 className="max-w-xs text-2xl font-semibold leading-tight text-[#4e2f16]">
                    {lang === "ru" ? project.titleRu : project.titleEn}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[#7e6049] md:text-base">
                    {lang === "ru" ? project.textRu : project.textEn}
                  </p>
                  <div className="mt-8 flex items-center gap-2 text-[#6f4321]">
                    <span className="text-sm font-medium">
                      {lang === "ru" ? "Подходит для бизнеса" : "Suitable for business"}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrustStrip({ lang }: LangProps) {
  const points = [
    {
      ru: "Фокус на пользе, а не на лишнем визуальном шуме",
      en: "Focused on usefulness, not unnecessary visual noise",
    },
    {
      ru: "Стильный интерфейс с премиальным ощущением",
      en: "Stylish interfaces with a premium feel",
    },
    {
      ru: "Автоматизация, которая реально экономит время",
      en: "Automation that genuinely saves time",
    },
    {
      ru: "Двуязычная подача для международной коммуникации",
      en: "Bilingual delivery for international communication",
    },
  ];

  return (
    <section className="px-4 py-10 md:px-8 md:py-14">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-[#8a5a34]/15 bg-[#fff7ef]/75 p-5 shadow-[0_18px_55px_rgba(90,56,30,0.08)] md:p-7">
        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
          {points.map((point) => (
            <div
              key={point.en}
              className="inline-flex items-center gap-2 rounded-full border border-[#8a5a34]/15 bg-[#fffdf9] px-4 py-3 text-sm text-[#6f533f]"
            >
              <CheckCircle2 className="h-4 w-4 text-[#6f4321]" />
              {lang === "ru" ? point.ru : point.en}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials({ lang }: LangProps) {
  return (
    <section className="px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          badge={lang === "ru" ? "Подход к качеству" : "Quality mindset"}
          title={lang === "ru" ? "Как должен ощущаться результат" : "How the result should feel"}
          subtitle={
            lang === "ru"
              ? "Хороший продукт должен быть понятным, быстрым, красивым и вызывать ощущение, что всё сделано на уровне."
              : "A good product should be clear, fast, elegant, and feel like it was built with intention and quality."
          }
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.author + index}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
            >
              <Card className="h-full rounded-[2rem] border-[#8a5a34]/15 bg-[#fffaf6]/85 shadow-[0_16px_50px_rgba(90,56,30,0.08)]">
                <CardContent className="p-8">
                  <div className="mb-5 flex gap-1 text-[#b17845]">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star key={star} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-lg leading-8 text-[#5d3a20]">
                    “{lang === "ru" ? item.quoteRu : item.quoteEn}”
                  </p>
                  <div className="mt-6 text-sm font-medium uppercase tracking-[0.22em] text-[#8b6d55]">
                    {item.author}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ({ lang }: LangProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className="px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          badge={lang === "ru" ? "FAQ" : "FAQ"}
          title={lang === "ru" ? "Частые вопросы" : "Common questions"}
          subtitle={
            lang === "ru"
              ? "Коротко о формате работы, типах задач и том, что можно реализовать вместе."
              : "A quick overview of the workflow, project types, and what we can build together."
          }
        />

        <div className="space-y-4">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={item.qEn}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <div className="overflow-hidden rounded-[1.6rem] border border-[#8a5a34]/15 bg-[#fffaf6]/85 shadow-[0_14px_40px_rgba(90,56,30,0.08)]">
                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left md:px-7 md:py-6"
                  >
                    <div className="text-lg font-semibold text-[#4e2f16]">
                      {lang === "ru" ? item.qRu : item.qEn}
                    </div>
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full bg-[#f1dfcf] text-[#6f4321] transition-transform ${
                        isOpen ? "rotate-180" : "rotate-0"
                      }`}
                    >
                      <ChevronDown className="h-5 w-5" />
                    </div>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35 }}
                      >
                        <div className="px-6 pb-6 text-sm leading-7 text-[#7d5f48] md:px-7 md:pb-7 md:text-base">
                          {lang === "ru" ? item.aRu : item.aEn}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Contact({ lang }: LangProps) {
  return (
    <section id="contact" className="px-4 pb-20 pt-20 md:px-8 md:pb-28 md:pt-28">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
        >
          <div className="rounded-[2.2rem] border border-[#8a5a34]/15 bg-[#fffaf6]/85 p-8 shadow-[0_18px_60px_rgba(90,56,30,0.09)] md:p-10">
            <Badge className="mb-5 border border-[#8a5a34]/20 bg-[#f8eadc] px-4 py-1 text-[#6f4321]">
              {lang === "ru" ? "Контакт" : "Contact"}
            </Badge>
            <h2 className="text-3xl font-semibold leading-tight text-[#4e2f16] md:text-5xl">
              {lang === "ru"
                ? "Давайте соберём сильное цифровое решение"
                : "Let’s build a strong digital solution"}
            </h2>
            <p className="mt-5 text-base leading-8 text-[#7d5f48] md:text-lg">
              {lang === "ru"
                ? "Если вам нужен сайт, приложение, автоматизация процессов или внедрение ИИ-агентов — можно написать и обсудить задачу. Я ориентируюсь на понятную структуру, стильный результат и практическую пользу."
                : "If you need a website, an app, process automation, or AI agent implementation, we can discuss the task. I focus on clarity, premium execution, and practical value."}
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-4 rounded-[1.4rem] border border-[#8a5a34]/15 bg-[#fffdf9] p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#6f4321] text-[#fff8f1] shadow-[0_0_25px_rgba(111,67,33,0.28)]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.22em] text-[#8d6d56]">Email</div>
                  <div className="mt-1 text-base font-medium text-[#4e2f16]">kibernomnom@gmail.com</div>
                </div>
              </div>
              <div className="flex items-center gap-4 rounded-[1.4rem] border border-[#8a5a34]/15 bg-[#fffdf9] p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#6f4321] text-[#fff8f1] shadow-[0_0_25px_rgba(111,67,33,0.28)]">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.22em] text-[#8d6d56]">
                    {lang === "ru" ? "Мессенджер" : "Messenger"}
                  </div>
                  <div className="mt-1 text-base font-medium text-[#4e2f16]">@KiberNom</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.08 }}
        >
          <div className="rounded-[2.2rem] border border-[#8a5a34]/15 bg-[#fffaf6]/85 p-8 shadow-[0_18px_60px_rgba(90,56,30,0.09)] md:p-10">
            <div className="mb-6 text-2xl font-semibold text-[#4e2f16]">
              {lang === "ru" ? "Форма заявки" : "Inquiry form"}
            </div>
            <form className="space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#6f533f]">
                    {lang === "ru" ? "Ваше имя" : "Your name"}
                  </label>
                  <Input
                    placeholder={lang === "ru" ? "Как к вам обращаться" : "How should I call you?"}
                    className="h-12 rounded-2xl border-[#8a5a34]/15 bg-[#fffdf9] text-[#4e2f16] placeholder:text-[#a0826c]"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#6f533f]">Email</label>
                  <Input
                    placeholder="your@email.com"
                    className="h-12 rounded-2xl border-[#8a5a34]/15 bg-[#fffdf9] text-[#4e2f16] placeholder:text-[#a0826c]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#6f533f]">
                  {lang === "ru" ? "Тип задачи" : "Type of project"}
                </label>
                <Input
                  placeholder={
                    lang === "ru"
                      ? "Сайт, приложение, AI-агент, автоматизация..."
                      : "Website, app, AI agent, automation..."
                  }
                  className="h-12 rounded-2xl border-[#8a5a34]/15 bg-[#fffdf9] text-[#4e2f16] placeholder:text-[#a0826c]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#6f533f]">
                  {lang === "ru" ? "Описание задачи" : "Project details"}
                </label>
                <Textarea
                  placeholder={
                    lang === "ru"
                      ? "Опишите задачу, цель, текущую проблему и желаемый результат"
                      : "Describe the task, goal, current problem, and desired outcome"
                  }
                  className="min-h-[170px] rounded-[1.4rem] border-[#8a5a34]/15 bg-[#fffdf9] text-[#4e2f16] placeholder:text-[#a0826c]"
                />
              </div>

              <Button className="h-14 rounded-full bg-[#6f4321] px-8 text-base text-[#fffaf5] shadow-[0_0_35px_rgba(111,67,33,0.35)] hover:bg-[#5f391b]">
                {lang === "ru" ? "Отправить запрос" : "Send inquiry"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer({ lang, setLang }: LangSetterProps) {
  return (
    <footer className="px-4 pb-10 pt-4 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 rounded-[2rem] border border-[#8a5a34]/15 bg-[#fff8f1]/75 px-6 py-6 shadow-[0_16px_45px_rgba(90,56,30,0.08)] md:flex-row md:px-8">
        <div>
          <div className="text-lg font-semibold text-[#4e2f16]">Portfolio</div>
          <div className="mt-1 text-sm text-[#856651]">
            {lang === "ru"
              ? "Разработка сайтов, приложений и AI-автоматизация для бизнеса"
              : "Websites, apps, and AI automation for business"}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <LanguagePill lang={lang} setLang={setLang} />
        </div>
      </div>
    </footer>
  );
}

export default function PortfolioCoffeeLanding() {
  const [lang, setLang] = useState<Lang>("ru");

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "auto";
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f5e8da] text-[#3a2111] selection:bg-[#8a5a34] selection:text-[#fff8f1]">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(180,121,69,0.12),transparent_25%),radial-gradient(circle_at_85%_15%,rgba(121,78,44,0.10),transparent_22%),radial-gradient(circle_at_50%_75%,rgba(167,123,82,0.10),transparent_30%)]" />
      <Navbar lang={lang} setLang={setLang} />
      <main className="relative z-10">
        <Hero lang={lang} />
        <TrustStrip lang={lang} />
        <Services lang={lang} />
        <Skills lang={lang} />
        <SystemSection lang={lang} />
        <ProjectShowcase lang={lang} />
        <Testimonials lang={lang} />
        <FAQ lang={lang} />
        <Contact lang={lang} />
      </main>
      <Footer lang={lang} setLang={setLang} />
    </div>
  );
}
