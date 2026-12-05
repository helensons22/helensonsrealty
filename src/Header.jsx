import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const links = [
  ["01", "Buy", "#journeys"],
  ["02", "Rent", "#journeys"],
  ["03", "Sell", "#contact"],
  ["04", "Off-plan", "#lifestyle"],
  ["05", "Communities", "#communities"],
  ["06", "JLT guide", "#about"],
  ["07", "Enquire", "#contact"],
];

const areas = [
  ["Jumeirah Lake Towers", "#communities"],
  ["Dubai Marina", "#communities"],
  ["Business Bay", "#communities"],
  ["Downtown", "#communities"],
];

const menus = [
  {
    id: "buy",
    label: "Buy",
    href: "#journeys",
    items: [
      ["Apartments for sale", "Studios to larger homes", "#journeys"],
      ["Townhouses", "Family houses", "#journeys"],
      ["Ready homes", "Move in after transfer", "#journeys"],
      ["Villas", "Houses near the water", "#lifestyle"],
      ["Penthouses", "High floors, wide views", "#lifestyle"],
      ["Residency questions", "Asked before you offer", "#faq"],
    ],
    card: {
      image: "/assets/dusk-tower.jpg",
      kicker: "For buyers",
      title: "A shortlist, not a catalogue.",
      copy: "Homes in JLT, Marina, Business Bay and Downtown, matched to the brief first.",
      href: "#about",
      cta: "See the shortlist",
    },
  },
  {
    id: "rent",
    label: "Rent",
    href: "#journeys",
    items: [
      ["Apartments to lease", "Studios to three beds", "#journeys"],
      ["Family homes", "Space for a longer let", "#journeys"],
      ["Furnished flats", "Move in with less to pack", "#journeys"],
      ["Marina lets", "Promenade and sea light", "#communities"],
      ["JLT lets", "Lakes, metro, DMCC", "#communities"],
      ["Offices", "Space inside the free zone", "#lifestyle"],
    ],
    card: {
      image: "/assets/family-home.jpg",
      kicker: "For tenants",
      title: "A home you can actually live in.",
      copy: "Lease options around the lakes and the marina, with fees explained first.",
      href: "#journeys",
      cta: "See homes to lease",
    },
  },
  {
    id: "sell",
    label: "Sell",
    href: "#contact",
    items: [
      ["List a home", "Apartment, villa or townhouse", "#contact"],
      ["List an office", "DMCC and Business Bay", "#contact"],
      ["Price guidance", "A range before you list", "#contact"],
      ["Landlord brief", "Let it, or sell it", "#contact"],
    ],
    card: {
      image: "/assets/villa-glass.jpg",
      kicker: "For owners",
      title: "Tell us what you are selling.",
      copy: "Share the building and the ask. We reply with who is actually looking.",
      href: "#contact",
      cta: "Start a listing",
    },
  },
  {
    id: "offplan",
    label: "Off-plan",
    href: "#lifestyle",
    items: [
      ["New launches", "Projects worth a visit", "#about"],
      ["Payment plans", "What the schedule really is", "#lifestyle"],
      ["Handover homes", "Closer to the keys", "#lifestyle"],
      ["Downtown plans", "City-centre launches", "#communities"],
      ["Marina plans", "Waterfront launches", "#communities"],
      ["Questions first", "Fees, title and timing", "#faq"],
    ],
    card: {
      image: "/assets/twin-towers-dusk.jpg",
      kicker: "Off-plan",
      title: "Pay, then collect the keys.",
      copy: "Launches we would cross town for, with the plan explained before you reserve.",
      href: "#about",
      cta: "View launches",
    },
  },
  {
    id: "communities",
    label: "Communities",
    href: "#communities",
    items: [
      ["Jumeirah Lake Towers", "Lakes, metro and DMCC", "#communities"],
      ["Dubai Marina", "Promenade, about five minutes", "#communities"],
      ["Business Bay", "Canal and Sheikh Zayed Road", "#communities"],
      ["Downtown Dubai", "Burj view, city centre", "#communities"],
      ["Why JLT", "The practical reasons", "#about"],
      ["How we compare them", "Price, metro, who lives there", "#approach"],
    ],
    card: {
      image: "/assets/courtyard-apartments.jpg",
      kicker: "Who you speak to",
      title: "Property advisors.",
      copy: "One adviser for a purchase, a lease, an off-plan reservation or a listing.",
      href: "#communities",
      cta: "Meet the advisors",
    },
  },
];

const ease = [0.22, 1, 0.36, 1];

function navReveal(scrolls, mobile) {
  if (mobile) return 1;
  const x = Math.max(0, Math.min(1, (scrolls - 2.15) / 0.4));
  return x * x * (3 - 2 * x);
}

export function Header() {
  const headerRef = useRef(null);
  const closeTimer = useRef(0);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(null);

  function showMenu(id) {
    window.clearTimeout(closeTimer.current);
    setMenu(id);
  }

  function hideMenu() {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMenu(null), 140);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        setMenu(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    let frame = 0;
    const paint = () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const mobile = window.matchMedia("(max-width: 840px)").matches;
      const scrolls = window.scrollY / window.innerHeight;
      const reveal = open || mobile ? 1 : reduce ? (scrolls >= 2.15 ? 1 : 0) : navReveal(scrolls, false);
      const shown = reveal.toFixed(4);
      header.style.setProperty("--nav-in", shown);
      document.documentElement.style.setProperty("--nav-in", shown);
      header.style.pointerEvents = reveal > 0.35 ? "auto" : "none";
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
  }, [open]);

  return (
    <>
      <header
        ref={headerRef}
        className={open ? "site-header scrolled is-open" : "site-header scrolled"}
        onMouseLeave={hideMenu}
      >
        <a className="brand" href="#top" aria-label="Helen and Sons Realty home">
          <img className="brand-on-dark" src="/assets/helen-logo.png" alt="" width="679" height="202" />
          <img className="brand-on-light" src="/assets/helen-logo-ink.png?v=2" alt="" width="679" height="202" />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {menus.map((item) => (
            <div
              className={menu === item.id ? "nav-item is-open" : "nav-item"}
              key={item.id}
              onMouseEnter={() => showMenu(item.id)}
            >
              <a
                href={item.href}
                aria-expanded={menu === item.id}
                aria-controls={`nav-${item.id}`}
                onFocus={() => showMenu(item.id)}
              >
                {item.label}
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.2 4.3 6 8l3.8-3.7" fill="none" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </a>
            </div>
          ))}
        </nav>
        {menus.map((item) =>
          menu === item.id ? (
            <div
              className="nav-drop"
              id={`nav-${item.id}`}
              key={`${item.id}-panel`}
              role="region"
              aria-label={item.label}
              onMouseEnter={() => showMenu(item.id)}
            >
              <div>
                <p className="nav-drop-title">{item.label}</p>
                <div className="nav-drop-links">
                  {item.items.map(([title, note, href]) => (
                    <a key={title} href={href} onClick={() => setMenu(null)}>
                      <span>{title.slice(0, 1)}</span>
                      <span>
                        <strong>{title}</strong>
                        <small>{note}</small>
                      </span>
                    </a>
                  ))}
                </div>
                <div className="nav-drop-areas">
                  {areas.map(([label, href]) => (
                    <a key={label} href={href} onClick={() => setMenu(null)}>
                      {label}
                    </a>
                  ))}
                </div>
              </div>
              <a className="nav-drop-card" href={item.card.href} onClick={() => setMenu(null)}>
                <img src={item.card.image} alt="" />
                <span>
                  <small>{item.card.kicker}</small>
                  <strong>{item.card.title}</strong>
                  <em>{item.card.copy}</em>
                  <b>{item.card.cta} →</b>
                </span>
              </a>
            </div>
          ) : null,
        )}
        <div className="nav-actions">
          <a className="nav-phone" href="tel:+971506335059">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M7.2 3.6c.4-.4 1-.5 1.5-.3l2.2.9c.5.2.8.7.8 1.2l-.3 2.4c0 .4-.2.8-.6 1L9.4 10c.8 1.6 2 2.8 3.6 3.6l1.2-1.4c.3-.3.7-.5 1.1-.5l2.4-.3c.5 0 1 .3 1.2.8l.9 2.2c.2.5.1 1.1-.3 1.5l-1.5 1.5c-.4.4-1 .6-1.6.5C11.2 17.2 6.8 12.8 6.2 7.1c-.1-.6.1-1.2.5-1.6L7.2 3.6Z"
              />
            </svg>
            +971 50 633 5059
          </a>
          <a href="#contact" className="nav-cta">
            Enquire
          </a>
        </div>
        <button
          className={open ? "menu-toggle open" : "menu-toggle"}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease }}
          >
            <div className="mobile-menu-inner">
              <p className="menu-overline">HELEN AND SONS REALTY</p>
              {links.map(([index, label, href], i) => (
                <motion.a
                  key={href + label}
                  href={href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease, delay: 0.05 + i * 0.04 }}
                >
                  {label}
                  <span>{index}</span>
                </motion.a>
              ))}
              <p>Buy, rent, sell and off-plan advice across JLT, Dubai Marina, Business Bay and Downtown.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
