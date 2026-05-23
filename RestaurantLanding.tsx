import { useEffect, useMemo, useState } from "react";

import tascaLogo from "../assets/tasca-logo.png";

type MenuItem = {
  title: string;
  description: string;
  price: string;
  image: string;
  tag: string;
};

type Experience = {
  title: string;
  detail: string;
};

type Testimonial = {
  text: string;
  author: string;
};

const menuItems: MenuItem[] = [
  {
    title: "Polvo a baixa temperatura",
    description: "Com purÃ© de batata-doce, azeite de alho assado e legumes da Ã©poca.",
    price: "26 EUR",
    image: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=1200&q=80",
    tag: "Assinatura"
  },
  {
    title: "Lombo de atum dos AÃ§ores",
    description: "Selado no ponto, molho cÃ­trico e ervas frescas da ilha.",
    price: "24 EUR",
    image: "https://images.unsplash.com/photo-1604908554027-3f396d26e4f4?auto=format&fit=crop&w=1200&q=80",
    tag: "Mais pedido"
  },
  {
    title: "TÃ¡bua da casa para partilhar",
    description: "Queijos, enchidos artesanais, compotas e pÃ£o de fermentaÃ§Ã£o lenta.",
    price: "19 EUR",
    image: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1200&q=80",
    tag: "Ideal para 2-3 pessoas"
  }
];

const experiences: Experience[] = [
  {
    title: "DegustaÃ§Ã£o com vinho",
    detail: "Menu de 5 momentos com harmonizaÃ§Ã£o de vinhos portugueses."
  },
  {
    title: "Jantar de grupo",
    detail: "SoluÃ§Ãµes para empresas, aniversÃ¡rios e eventos atÃ© 40 pessoas."
  },
  {
    title: "Noites temÃ¡ticas",
    detail: "Fados, petiscos sazonais e ediÃ§Ã£o especial com produtos locais."
  },
  {
    title: "Takeaway premium",
    detail: "Os pratos mais procurados com embalagem cuidada para levar."
  }
];

const testimonials: Testimonial[] = [
  {
    text: "ChegÃ¡mos por recomendaÃ§Ã£o e voltÃ¡mos no dia seguinte. Cozinha com identidade e serviÃ§o muito humano.",
    author: "Marta R., Lisboa"
  },
  {
    text: "Ã“timo para levar clientes: ambiente elegante sem ser formal, comida impecÃ¡vel.",
    author: "Tiago S., Porto"
  },
  {
    text: "A melhor experiÃªncia gastronÃ³mica que tivemos em Ponta Delgada.",
    author: "Helena e Rui, Coimbra"
  }
];

const navSections = [
  { id: "inicio", label: "InÃ­cio" },
  { id: "sobre", label: "Sobre" },
  { id: "menu", label: "Menu" },
  { id: "experiencias", label: "ExperiÃªncias" },
  { id: "reservas", label: "Reservas" }
];

type WebAsset = {
  uri: string;
  width?: number;
  height?: number;
};

function resolveImageSrc(asset: string | WebAsset): string {
  if (typeof asset === "string") {
    return asset;
  }

  return asset.uri;
}

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const logoSrc = useMemo(() => resolveImageSrc(tascaLogo as string | WebAsset), []);

  const today = useMemo(
    () =>
      new Intl.DateTimeFormat("pt-PT", {
        weekday: "long",
        day: "2-digit",
        month: "long"
      }).format(new Date()),
    []
  );

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const root = document.getElementById("root");
    const appRoot = root?.firstElementChild as HTMLElement | null;

    const previous = {
      htmlOverflow: html.style.overflow,
      htmlHeight: html.style.height,
      bodyOverflow: body.style.overflow,
      bodyHeight: body.style.height,
      rootOverflow: root?.style.overflow ?? "",
      rootHeight: root?.style.height ?? "",
      appRootOverflow: appRoot?.style.overflow ?? "",
      appRootHeight: appRoot?.style.height ?? ""
    };

    html.style.overflow = "auto";
    html.style.height = "auto";
    body.style.overflow = "auto";
    body.style.height = "auto";

    if (root) {
      root.style.overflow = "auto";
      root.style.height = "auto";
    }

    if (appRoot) {
      appRoot.style.overflow = "visible";
      appRoot.style.height = "auto";
    }

    return () => {
      html.style.overflow = previous.htmlOverflow;
      html.style.height = previous.htmlHeight;
      body.style.overflow = previous.bodyOverflow;
      body.style.height = previous.bodyHeight;

      if (root) {
        root.style.overflow = previous.rootOverflow;
        root.style.height = previous.rootHeight;
      }

      if (appRoot) {
        appRoot.style.overflow = previous.appRootOverflow;
        appRoot.style.height = previous.appRootHeight;
      }
    };
  }, []);

  useEffect(() => {
    setLoaded(true);

    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const revealTargets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const sectionTargets = document.querySelectorAll<HTMLElement>("[data-section]");

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.22 }
    );

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.45 }
    );

    revealTargets.forEach((item) => revealObserver.observe(item));
    sectionTargets.forEach((item) => sectionObserver.observe(item));

    return () => {
      revealTargets.forEach((item) => revealObserver.unobserve(item));
      sectionTargets.forEach((item) => sectionObserver.unobserve(item));
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="page">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Manrope:wght@400;500;600;700&display=swap");

        :root {
          --ink: #1f1714;
          --ink-soft: #52443d;
          --bg: #f8f1e7;
          --paper: #fffdfa;
          --accent: #bc5c34;
          --accent-strong: #8f3f1e;
          --line: #ebd8c7;
          --champagne: #f3e3d3;
          --forest: #244236;
          --hero-shadow: rgba(16, 11, 9, 0.42);
        }

        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        html,
        body,
        #root,
        #root > div,
        #root > div > div {
          width: 100%;
          min-width: 100%;
          min-height: 100%;
          height: 100% !important;
          display: block !important;
          overflow-y: auto !important;
          overflow-x: hidden;
        }

        body {
          margin: 0;
          width: 100%;
        }

        .page {
          font-family: "Manrope", sans-serif;
          color: var(--ink);
          background:
            radial-gradient(circle at 8% 4%, #fffaf2 0%, rgba(255, 250, 242, 0) 54%),
            radial-gradient(circle at 93% 2%, #f3dfca 0%, rgba(243, 223, 202, 0) 36%),
            var(--bg);
          min-height: 100vh;
          min-height: 100dvh;
          width: 100%;
        }

        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.85s ease, transform 0.85s ease;
        }

        .reveal.show {
          opacity: 1;
          transform: translateY(0);
        }

        .top-note {
          text-align: center;
          background: #201614;
          color: #f5e3d2;
          font-size: 12px;
          letter-spacing: 1.4px;
          padding: 9px 12px;
          text-transform: uppercase;
        }

        .nav-wrap {
          position: sticky;
          top: 0;
          z-index: 70;
          transition: background 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease;
          border-bottom: 1px solid transparent;
        }

        .nav-wrap.solid {
          background: rgba(248, 241, 231, 0.88);
          backdrop-filter: blur(14px);
          box-shadow: 0 10px 28px rgba(70, 38, 22, 0.08);
          border-color: var(--line);
        }

        .nav {
          max-width: 1200px;
          margin: 0 auto;
          padding: 14px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
        }

        .brand {
          min-width: 170px;
        }

        .brand-mark {
          font-family: "Cormorant Garamond", serif;
          font-size: 32px;
          line-height: 0.9;
          letter-spacing: 0.8px;
          margin: 0;
        }

        .brand-copy {
          margin: 5px 0 0;
          color: var(--ink-soft);
          font-size: 11px;
          letter-spacing: 1.6px;
          text-transform: uppercase;
        }

        .nav-links {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          flex-wrap: wrap;
        }

        .nav-btn {
          border: none;
          background: transparent;
          padding: 8px 12px;
          border-radius: 999px;
          color: var(--ink-soft);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          cursor: pointer;
          transition: background 0.3s ease, color 0.3s ease;
        }

        .nav-btn.active,
        .nav-btn:hover {
          background: #f3dfca;
          color: var(--ink);
        }

        .primary-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: none;
          border-radius: 999px;
          padding: 11px 18px;
          text-decoration: none;
          background: linear-gradient(135deg, var(--accent) 0%, var(--accent-strong) 100%);
          color: #fff8f2;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          box-shadow: 0 10px 25px rgba(130, 56, 26, 0.28);
          transition: transform 0.25s ease, filter 0.25s ease;
        }

        .primary-cta:hover {
          transform: translateY(-2px);
          filter: saturate(1.05);
        }

        .hero {
          min-height: 92vh;
          padding: 95px 20px 65px;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hero::before {
          content: "";
          position: absolute;
          inset: 0;
          background:
            linear-gradient(110deg, rgba(16, 10, 8, 0.8) 10%, rgba(16, 10, 8, 0.36) 55%),
            url("https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=2200&q=80") center/cover no-repeat;
          transform: scale(1.02);
          animation: heroZoom 15s ease-out forwards;
        }

        .hero::after {
          content: "";
          position: absolute;
          inset: auto -9% -34% auto;
          width: 390px;
          height: 390px;
          border-radius: 999px;
          background: radial-gradient(circle, rgba(198, 94, 54, 0.42) 0%, rgba(198, 94, 54, 0) 72%);
          filter: blur(2px);
        }

        @keyframes heroZoom {
          from { transform: scale(1.08); }
          to { transform: scale(1.01); }
        }

        .hero-content {
          width: min(1120px, 100%);
          display: grid;
          grid-template-columns: 1.18fr 0.82fr;
          gap: 28px;
          align-items: end;
          position: relative;
          z-index: 2;
        }

        .hero-copy {
          color: #f9eada;
          text-shadow: 0 2px 20px var(--hero-shadow);
          max-width: 730px;
        }

        .hero-pill {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: rgba(255, 247, 234, 0.15);
          border: 1px solid rgba(255, 236, 215, 0.35);
          border-radius: 999px;
          padding: 6px 12px;
          font-size: 12px;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .hero h1 {
          margin: 18px 0 14px;
          font-family: "Cormorant Garamond", serif;
          font-size: clamp(54px, 8vw, 98px);
          line-height: 0.9;
          letter-spacing: 1px;
          font-weight: 600;
        }

        .hero p {
          margin: 0;
          font-size: clamp(16px, 2vw, 20px);
          line-height: 1.7;
          max-width: 65ch;
          color: rgba(250, 240, 225, 0.95);
        }

        .hero-actions {
          margin-top: 30px;
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }

        .ghost-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          padding: 10px 18px;
          border: 1px solid rgba(245, 223, 196, 0.58);
          color: #f8e9d6;
          text-decoration: none;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          background: rgba(22, 15, 12, 0.35);
        }

        .hero-card {
          background: rgba(255, 250, 244, 0.94);
          border: 1px solid rgba(236, 207, 182, 0.9);
          border-radius: 22px;
          padding: 22px;
          box-shadow: 0 18px 40px rgba(37, 18, 8, 0.16);
          color: var(--ink);
        }

        .hero-logo-wrap {
          border: 1px solid #efd8c4;
          border-radius: 14px;
          overflow: hidden;
          background: #fff7ef;
          margin-bottom: 14px;
        }

        .hero-logo {
          width: 100%;
          display: block;
          height: auto;
        }

        .hero-card h3 {
          margin: 0;
          font-family: "Cormorant Garamond", serif;
          font-size: 34px;
        }

        .hero-card p {
          color: var(--ink-soft);
          font-size: 15px;
          line-height: 1.65;
          margin: 10px 0 18px;
        }

        .hero-list {
          margin: 0;
          padding: 0;
          list-style: none;
          display: grid;
          gap: 10px;
        }

        .hero-list li {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          border-bottom: 1px dashed #e8cfb7;
          padding-bottom: 9px;
          font-size: 14px;
        }

        .hero-list strong {
          font-weight: 700;
        }

        .stats {
          margin: -34px auto 0;
          width: min(1120px, calc(100% - 40px));
          padding: 0;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 12px;
          position: relative;
          z-index: 4;
        }

        .stat {
          background: var(--paper);
          border: 1px solid var(--line);
          border-radius: 15px;
          padding: 16px;
        }

        .stat h4 {
          margin: 0;
          font-family: "Cormorant Garamond", serif;
          font-size: 34px;
          color: #2f221d;
        }

        .stat p {
          margin: 6px 0 0;
          font-size: 13px;
          color: var(--ink-soft);
          line-height: 1.45;
        }

        .section {
          max-width: 1120px;
          margin: 0 auto;
          padding: 88px 20px;
        }

        .section-head {
          display: grid;
          gap: 12px;
          max-width: 760px;
          margin-bottom: 34px;
        }

        .kicker {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: var(--accent-strong);
          font-size: 12px;
          letter-spacing: 1.4px;
          text-transform: uppercase;
          font-weight: 700;
        }

        .kicker::before {
          content: "";
          width: 34px;
          height: 1px;
          background: var(--accent);
        }

        .section h2 {
          margin: 0;
          font-family: "Cormorant Garamond", serif;
          font-size: clamp(38px, 4.8vw, 56px);
          line-height: 0.96;
          letter-spacing: 0.4px;
        }

        .section-sub {
          margin: 0;
          font-size: 17px;
          color: var(--ink-soft);
          line-height: 1.7;
        }

        .about-layout {
          display: grid;
          grid-template-columns: 1.08fr 0.92fr;
          gap: 26px;
          align-items: stretch;
        }

        .about-text {
          border-radius: 20px;
          border: 1px solid var(--line);
          background: var(--paper);
          padding: 26px;
          line-height: 1.9;
          color: #3f332d;
        }

        .about-note {
          border-radius: 20px;
          background:
            linear-gradient(165deg, #f9e7d3 0%, #eed6be 100%);
          border: 1px solid #e6c9ac;
          padding: 28px;
          display: grid;
          align-content: space-between;
          gap: 18px;
        }

        .about-note blockquote {
          margin: 0;
          font-family: "Cormorant Garamond", serif;
          font-size: clamp(30px, 3.4vw, 46px);
          line-height: 1.03;
          color: #2a1d17;
        }

        .about-note p {
          margin: 0;
          color: #4a3d35;
          line-height: 1.7;
        }

        .menu-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }

        .menu-card {
          border: 1px solid var(--line);
          background: var(--paper);
          border-radius: 20px;
          overflow: hidden;
          transition: transform 0.28s ease, box-shadow 0.28s ease;
        }

        .menu-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 36px rgba(76, 41, 23, 0.13);
        }

        .menu-image-wrap {
          position: relative;
          overflow: hidden;
          height: 210px;
        }

        .menu-image-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s ease;
        }

        .menu-card:hover .menu-image-wrap img {
          transform: scale(1.06);
        }

        .menu-tag {
          position: absolute;
          top: 14px;
          left: 14px;
          background: rgba(22, 14, 11, 0.78);
          border: 1px solid rgba(247, 219, 190, 0.45);
          color: #f6e7d8;
          padding: 5px 10px;
          border-radius: 999px;
          font-size: 11px;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .menu-content {
          padding: 18px;
          display: grid;
          gap: 8px;
        }

        .menu-topline {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 10px;
        }

        .menu-title {
          margin: 0;
          font-family: "Cormorant Garamond", serif;
          font-size: 29px;
          line-height: 1.05;
        }

        .menu-price {
          color: var(--forest);
          font-size: 14px;
          font-weight: 700;
        }

        .menu-content p {
          margin: 0;
          color: #5b4c44;
          font-size: 14px;
          line-height: 1.65;
        }

        .exp-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
        }

        .exp-card {
          border: 1px solid var(--line);
          background: rgba(255, 252, 247, 0.9);
          border-radius: 18px;
          padding: 20px;
        }

        .exp-card h3 {
          margin: 0 0 8px;
          font-size: 20px;
          font-family: "Cormorant Garamond", serif;
        }

        .exp-card p {
          margin: 0;
          color: #5d4e46;
          line-height: 1.65;
        }

        .testimonials {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
        }

        .quote {
          border-radius: 18px;
          border: 1px solid #e8d6c5;
          background: #fffaf3;
          padding: 20px;
          display: grid;
          gap: 12px;
        }

        .quote p {
          margin: 0;
          font-size: 15px;
          line-height: 1.7;
          color: #503f36;
        }

        .quote span {
          color: #8f3f1f;
          font-size: 12px;
          letter-spacing: 1px;
          text-transform: uppercase;
          font-weight: 700;
        }

        .reservation-box {
          border-radius: 24px;
          border: 1px solid #e7ccb1;
          background:
            linear-gradient(155deg, #fff7ed 0%, #f8e6d5 100%);
          padding: 28px;
          display: grid;
          grid-template-columns: 1.08fr 0.92fr;
          gap: 24px;
        }

        .reservation-copy h3 {
          margin: 0;
          font-family: "Cormorant Garamond", serif;
          font-size: clamp(35px, 5vw, 52px);
          line-height: 0.97;
        }

        .reservation-copy p {
          margin: 12px 0 0;
          line-height: 1.8;
          color: #4f4038;
        }

        .contact-list {
          margin: 22px 0 0;
          padding: 0;
          list-style: none;
          display: grid;
          gap: 10px;
        }

        .contact-list li {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 12px;
          border-bottom: 1px dashed #d9bfa6;
          padding-bottom: 9px;
          font-size: 14px;
        }

        .contact-list strong {
          color: #412c20;
        }

        .reservation-panel {
          background: rgba(255, 252, 247, 0.86);
          border: 1px solid #e9d4be;
          border-radius: 18px;
          padding: 18px;
          display: grid;
          gap: 14px;
        }

        .reservation-panel h4 {
          margin: 0;
          font-size: 19px;
        }

        .reservation-panel p {
          margin: 0;
          color: #5b4b41;
          line-height: 1.65;
          font-size: 14px;
        }

        .panel-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
        }

        .secondary-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          border-radius: 999px;
          border: 1px solid #d6baa0;
          padding: 10px 15px;
          color: #4f3426;
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          background: #fff8f1;
        }

        .footer {
          margin-top: 48px;
          border-top: 1px solid var(--line);
          padding: 30px 20px 38px;
          text-align: center;
          color: #6a5b52;
          font-size: 12px;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .floating-cta {
          position: fixed;
          right: 14px;
          bottom: 16px;
          z-index: 80;
          display: none;
        }

        .floating-cta a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 148px;
          border-radius: 999px;
          text-decoration: none;
          padding: 12px 16px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: #fff7f0;
          background: linear-gradient(135deg, #be5e38 0%, #8e3d1d 100%);
          box-shadow: 0 16px 34px rgba(88, 35, 16, 0.35);
        }

        @media (max-width: 1060px) {
          .hero-content {
            grid-template-columns: 1fr;
            align-items: stretch;
          }

          .hero-card {
            max-width: 550px;
          }

          .stats {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .about-layout,
          .reservation-box {
            grid-template-columns: 1fr;
          }

          .testimonials {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 780px) {
          .top-note {
            font-size: 10px;
            letter-spacing: 1px;
          }

          .nav {
            padding: 11px 14px;
            gap: 10px;
          }

          .brand-mark {
            font-size: 26px;
          }

          .brand-copy {
            font-size: 10px;
          }

          .nav-links {
            display: none;
          }

          .primary-cta.desktop {
            display: none;
          }

          .hero {
            padding-top: 78px;
          }

          .hero p {
            line-height: 1.6;
          }

          .stats {
            margin-top: -22px;
            width: calc(100% - 26px);
          }

          .menu-grid,
          .exp-grid,
          .testimonials {
            grid-template-columns: 1fr;
          }

          .section {
            padding: 72px 16px;
          }

          .floating-cta {
            display: block;
          }
        }
      `}</style>

      <div className="top-note">
        Hoje: {today} Â· Ãšltimas mesas para jantar disponÃ­veis via telefone
      </div>

      <header className={`nav-wrap ${scrolled ? "solid" : ""}`}>
        <nav className="nav">
          <div className="brand">
            <p className="brand-mark">A Tasca</p>
            <p className="brand-copy">Ponta Delgada Â· SÃ£o Miguel</p>
          </div>

          <div className="nav-links">
            {navSections.map((section) => (
              <button
                key={section.id}
                type="button"
                className={`nav-btn ${activeSection === section.id ? "active" : ""}`}
                onClick={() => scrollToSection(section.id)}
              >
                {section.label}
              </button>
            ))}
          </div>

          <a className="primary-cta desktop" href="#reservas">
            Reservar mesa
          </a>
        </nav>
      </header>

      <section id="inicio" data-section className="hero">
        <div className={`hero-content reveal ${loaded ? "show" : ""}`}>
          <div className="hero-copy">
            <span className="hero-pill">Cozinha tradicional portuguesa Â· AÃ§ores</span>
            <h1>Sabor que faz fila Ã  porta</h1>
            <p>
              Um espaÃ§o autÃªntico, pratos com identidade aÃ§oriana e uma experiÃªncia pensada para transformar visitas em
              clientes fiÃ©is.
            </p>

            <div className="hero-actions">
              <a className="primary-cta" href="#reservas">
                Quero reservar
              </a>
              <a className="ghost-cta" href="tel:+351296288880">
                Ligar agora
              </a>
            </div>
          </div>

          <aside className="hero-card" aria-label="InformaÃ§Ãµes rÃ¡pidas de reserva">
            <div className="hero-logo-wrap">
              <img className="hero-logo" src={logoSrc} alt="Logotipo A Tasca" />
            </div>
            <h3>Reserva rÃ¡pida</h3>
            <p>Atendimento direto para mesas, grupos e eventos privados.</p>
            <ul className="hero-list">
              <li>
                <span>Telefone</span>
                <strong>+351 296 288 880</strong>
              </li>
              <li>
                <span>Morada</span>
                <strong>R. do Aljube 16, Ponta Delgada</strong>
              </li>
              <li>
                <span>HorÃ¡rio</span>
                <strong>11:30 - 00:00</strong>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="stats reveal" data-reveal>
        <article className="stat">
          <h4>4.7/5</h4>
          <p>AvaliaÃ§Ã£o mÃ©dia reportada por visitantes.</p>
        </article>
        <article className="stat">
          <h4>+200</h4>
          <p>RefeiÃ§Ãµes servidas em dias de maior movimento.</p>
        </article>
        <article className="stat">
          <h4>+40</h4>
          <p>RÃ³tulos portugueses para harmonizaÃ§Ã£o.</p>
        </article>
        <article className="stat">
          <h4>100%</h4>
          <p>Foco em produto local e sazonal sempre que possÃ­vel.</p>
        </article>
      </section>

      <section id="sobre" data-section className="section">
        <div className="section-head reveal" data-reveal>
          <span className="kicker">Sobre o espaÃ§o</span>
          <h2>Uma tasca com alma, pensada para escalar vendas</h2>
          <p className="section-sub">
            Este layout foi desenhado para vender: posicionamento claro, prova social e chamadas de aÃ§Ã£o visÃ­veis em
            toda a jornada do visitante.
          </p>
        </div>

        <div className="about-layout reveal" data-reveal>
          <article className="about-text">
            Na prÃ¡tica, quem entra no site percebe em segundos o que torna o restaurante especial, encontra os pratos
            principais sem esforÃ§o e chega ao botÃ£o de reserva sem fricÃ§Ã£o.
            <br />
            <br />
            O resultado Ã© mais pedidos, mais reservas e melhor perceÃ§Ã£o de valor da marca.
          </article>

          <aside className="about-note">
            <blockquote>"NÃ£o estamos sÃ³ a mostrar pratos. Estamos a fechar mesas."</blockquote>
            <p>
              Estrutura orientada para conversÃ£o com visual premium, linguagem comercial e mÃºltiplos pontos de contacto.
            </p>
          </aside>
        </div>
      </section>

      <section id="menu" data-section className="section">
        <div className="section-head reveal" data-reveal>
          <span className="kicker">Menu em destaque</span>
          <h2>Pratos que justificam a visita e aumentam o ticket mÃ©dio</h2>
          <p className="section-sub">
            Expor os mais pedidos com imagem forte e preÃ§o visÃ­vel ajuda o cliente a decidir mais rÃ¡pido.
          </p>
        </div>

        <div className="menu-grid reveal" data-reveal>
          {menuItems.map((item) => (
            <article className="menu-card" key={item.title}>
              <div className="menu-image-wrap">
                <img src={item.image} alt={item.title} loading="lazy" />
                <span className="menu-tag">{item.tag}</span>
              </div>
              <div className="menu-content">
                <div className="menu-topline">
                  <h3 className="menu-title">{item.title}</h3>
                  <span className="menu-price">{item.price}</span>
                </div>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="experiencias" data-section className="section">
        <div className="section-head reveal" data-reveal>
          <span className="kicker">ExperiÃªncias</span>
          <h2>Mais motivos para voltar do que apenas "jantar fora"</h2>
          <p className="section-sub">SecÃ§Ãµes de experiÃªncias aumentam retenÃ§Ã£o, frequÃªncia e valor por cliente.</p>
        </div>

        <div className="exp-grid reveal" data-reveal>
          {experiences.map((item) => (
            <article className="exp-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head reveal" data-reveal>
          <span className="kicker">Prova social</span>
          <h2>Quando o cliente lÃª confianÃ§a, reserva mais rÃ¡pido</h2>
        </div>

        <div className="testimonials reveal" data-reveal>
          {testimonials.map((quote) => (
            <article className="quote" key={quote.author}>
              <p>"{quote.text}"</p>
              <span>{quote.author}</span>
            </article>
          ))}
        </div>
      </section>

      <section id="reservas" data-section className="section">
        <div className="reservation-box reveal" data-reveal>
          <div className="reservation-copy">
            <h3>Reserva a tua mesa agora</h3>
            <p>
              Transforma interesse em aÃ§Ã£o com um CTA final claro. Para campanhas pagas, esta secÃ§Ã£o Ã© o ponto de maior
              conversÃ£o.
            </p>

            <ul className="contact-list">
              <li>
                <span>Telefone</span>
                <strong>+351 296 288 880</strong>
              </li>
              <li>
                <span>LocalizaÃ§Ã£o</span>
                <strong>Ponta Delgada, SÃ£o Miguel</strong>
              </li>
              <li>
                <span>HorÃ¡rio</span>
                <strong>Segunda a SÃ¡bado Â· 11:30 - 00:00</strong>
              </li>
            </ul>
          </div>

          <aside className="reservation-panel">
            <h4>Pronto para campanha?</h4>
            <p>
              Este design jÃ¡ estÃ¡ preparado para receber trÃ¡fego de Instagram, Google Ads ou influenciadores com foco em
              reservas.
            </p>

            <div className="panel-actions">
              <a className="primary-cta" href="tel:+351296288880">
                Ligar e reservar
              </a>
              <a
                className="secondary-cta"
                href="https://wa.me/351296288880"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </section>

      <footer className="footer">
        Â© {new Date().getFullYear()} A Tasca Â· Layout premium orientado para conversÃ£o e reservas
      </footer>

      <div className="floating-cta">
        <a href="tel:+351296288880">Reservar agora</a>
      </div>
    </div>
  );
}

