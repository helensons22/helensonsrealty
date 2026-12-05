import { useEffect, useState } from "react";
import { motion } from "motion/react";

const searches = [
  ["Apartments in JLT", "#journeys"],
  ["Homes to lease", "#journeys"],
  ["Marina", "#communities"],
  ["Business Bay", "#communities"],
  ["Downtown", "#communities"],
  ["Off-plan launches", "#lifestyle"],
];

const columns = [
  {
    title: "Property",
    links: [
      ["Buy", "#journeys"],
      ["Rent", "#journeys"],
      ["Sell", "#contact"],
      ["Off-plan", "#lifestyle"],
      ["Communities", "#communities"],
    ],
  },
  {
    title: "Places",
    links: [
      ["Jumeirah Lake Towers", "#communities"],
      ["Dubai Marina", "#communities"],
      ["Business Bay", "#communities"],
      ["Downtown Dubai", "#communities"],
    ],
  },
  {
    title: "Company",
    links: [
      ["Area guide", "#about"],
      ["Why JLT", "#invest"],
      ["How we work", "#approach"],
      ["Questions", "#faq"],
      ["Enquire", "#contact"],
    ],
  },
  {
    title: "Connect",
    links: [
      ["+971 50 633 5059", "tel:+971506335059"],
      ["Enquire", "#contact"],
    ],
  },
];

const sectionIds = ["about", "journeys", "communities", "invest", "lifestyle", "approach", "faq", "contact", "grand-footer"];

function pageSections() {
  const hero = document.querySelector(".hero-stage");
  return [hero, ...sectionIds.map((id) => document.getElementById(id))].filter(
    (section) => section && section.getBoundingClientRect().height > 40,
  );
}

function BackToTop() {
  const [on, setOn] = useState(false);
  const [chat, setChat] = useState(false);

  useEffect(() => {
    let frame = 0;
    const paint = () => {
      const section = document.getElementById("about");
      const box = section ? section.getBoundingClientRect() : null;
      const passed = box ? box.bottom < 80 : false;
      const afterHero = box ? box.top < 120 : false;
      setOn((current) => (current === passed ? current : passed));
      setChat((current) => (current === afterHero ? current : afterHero));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  function goUp() {
    const sections = pageSections();
    let target = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top < 48) target = section;
    }
    const top = window.scrollY + target.getBoundingClientRect().top - 84;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }

  return (
    <div className="corner-actions">
      <button type="button" className={on ? "back-top is-on" : "back-top"} aria-label="Previous section" tabIndex={on ? 0 : -1} onClick={goUp}>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 10l5-5 5 5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </button>
      <motion.a
        className="whatsapp-fab"
        href="https://wa.me/971506335059"
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        tabIndex={chat ? 0 : -1}
        initial={false}
        animate={chat ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.6, y: 12 }}
        whileHover={chat ? { scale: 1.08, y: -2 } : undefined}
        whileTap={chat ? { scale: 0.94 } : undefined}
        transition={{ type: "spring", bounce: 0.32, visualDuration: 0.4 }}
        style={{ pointerEvents: chat ? "auto" : "none" }}
      >
        {chat ? <span className="whatsapp-ring" /> : null}
        <img src="/assets/whatsapp.svg" alt="" />
      </motion.a>
    </div>
  );
}

export function GrandFooter() {
  const [open, setOpen] = useState(false);

  return (
    <footer className="hns-footer" id="grand-footer">
      <BackToTop />
      <div className="hns-footer-bar">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span>Popular search</span>
          <svg viewBox="0 0 16 16" aria-hidden="true" className={open ? "is-open" : undefined}>
            <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </button>
        {open ? (
          <div className="hns-footer-searches">
            {searches.map(([label, href]) => (
              <a key={label} href={href}>
                {label}
              </a>
            ))}
          </div>
        ) : null}
      </div>

      <div className="hns-footer-main">
        <div className="hns-footer-brand">
          <a className="hns-footer-logo" href="#top">
            <img src="/assets/helen-logo-ink.png?v=2" alt="Helen and Sons Realty" width="679" height="202" />
          </a>
          <a href="tel:+971506335059">+971 50 633 5059</a>
          <address>
            Jumeirah Lake Towers
            <br />
            Dubai, United Arab Emirates
          </address>
          <a
            className="hns-footer-pin"
            href="https://maps.google.com/?q=Jumeirah+Lake+Towers+Dubai"
            target="_blank"
            rel="noreferrer"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12 2.5a7 7 0 0 0-7 7c0 5.1 7 12 7 12s7-6.9 7-12a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z"
              />
            </svg>
            Get directions
          </a>
        </div>

        <div className="hns-footer-columns">
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h3>{column.title}</h3>
              {column.links.map(([label, href]) => (
                <a key={label} href={href}>
                  {label}
                </a>
              ))}
            </nav>
          ))}
        </div>
      </div>

      <div className="hns-footer-base">
        <span>Jumeirah Lake Towers, Dubai</span>
        <span>© 2026 Helen and Sons Realty</span>
      </div>
    </footer>
  );
}
