import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SectionTop, Title } from "./Title";

const ease = [0.22, 1, 0.36, 1];

const launches = [
  {
    image: "/assets/courtyard-apartments.jpg",
    alt: "Curved apartment buildings around a landscaped courtyard",
    badge: "FRESH",
    place: "JLT lakes",
    kicker: "WAKE UP ON THE WATER",
    title: "A lake at the door",
    pin: "Jumeirah Lake Towers",
    chips: ["Studio–2 BR", "Metro walk"],
    price: "AED 900K",
  },
  {
    image: "/assets/dusk-tower.jpg",
    alt: "A residential tower lit at dusk",
    badge: "QUIETER",
    place: "Marina edge",
    kicker: "THE PROMENADE, NOT THE CROWD",
    title: "Five minutes from the boats",
    pin: "Dubai Marina",
    chips: ["1–3 BR", "Sea light"],
    price: "AED 1.6M",
  },
  {
    image: "/assets/night-towers.jpg",
    alt: "Two illuminated residential towers at night",
    badge: "SKYLINE",
    place: "City centre",
    kicker: "BURJ VIEW, SHORT COMMUTE",
    title: "Buy the skyline",
    pin: "Downtown Dubai",
    chips: ["1–4 BR", "Mall walk"],
    price: "AED 2.4M",
  },
  {
    image: "/assets/twin-towers-dusk.jpg",
    alt: "Twin residential towers at sunset",
    badge: "PLAN",
    place: "The canal",
    kicker: "MOVE IN ON A SCHEDULE",
    title: "Pay, then collect the keys",
    pin: "Business Bay",
    chips: ["1–2 BR", "Staged payments"],
    price: "AED 1.3M",
  },
];

const journeys = [
  {
    href: "#communities",
    index: "01 / BUY",
    kicker: "PROPERTY FOR SALE",
    title: "Ready apartments.",
    image: "/assets/townhouses.jpg",
    alt: "A row of modern townhouses along a palm-lined street",
  },
  {
    href: "#contact",
    index: "02 / RENT",
    kicker: "PROPERTY FOR LEASE",
    title: "Homes to lease.",
    image: "/assets/family-home.jpg",
    alt: "A family looking toward a modern house at sunset",
  },
  {
    href: "#lifestyle",
    index: "03 / OFF-PLAN",
    kicker: "NEW LAUNCHES",
    title: "Projects on plan.",
    image: "/assets/twin-towers-dusk.jpg",
    alt: "A new residential tower project at sunset",
  },
];

const places = [
  {
    title: "Sales advisor",
    role: "Buying",
    meta: "JLT, Marina, Business Bay, Downtown",
    pill: "Sale",
    image: "/assets/advisor-owner.png?v=3",
    alt: "Helen and Sons Realty owner advisor",
  },
  {
    title: "Owner advisor",
    role: "Listings",
    meta: "Sale and lease for homes and offices",
    pill: "Own",
    image: "/assets/advisor-sales.png?v=3",
    alt: "Helen and Sons Realty owner advisor",
  },
  {
    title: "Launch advisor",
    role: "Off-plan",
    meta: "Payment plans and handover dates",
    pill: "Launch",
    image: "/assets/advisor-launch.png?v=3",
    alt: "Helen and Sons Realty launch advisor",
  },
  {
    title: "Leasing advisor",
    role: "Leasing",
    meta: "Homes, furnished apartments, metro lets",
    pill: "Rent",
    image: "/assets/advisor-leasing.png?v=3",
    alt: "Helen and Sons Realty leasing advisor",
  },
];

const stories = [
  {
    step: "WHY JLT / 01",
    title: ["Location", "that works."],
    copy: "JLT sits on Sheikh Zayed Road: about five minutes to Dubai Marina, ten to Palm Jumeirah, fifteen to Downtown and twenty-five to Dubai International Airport.",
    image: "/assets/twin-towers-dusk.jpg",
    alt: "Residential towers above a green district at sunset",
  },
  {
    step: "WHY JLT / 02",
    title: ["Lakes and", "daily life."],
    copy: "JLT Park, the lake promenade and cluster dining give residents green space, playgrounds and evening walks without leaving the community.",
    image: "/assets/sunset-villa.jpg",
    alt: "A modern villa set in a lawn at sunset",
  },
  {
    step: "WHY JLT / 03",
    title: ["A place", "to work."],
    copy: "DMCC is one of Dubai's busiest free zones. Towers mix homes with offices, so many residents live a short walk from their company.",
    image: "/assets/place-to-work.jpg",
    alt: "A person working on a laptop beside a bright office window",
  },
  {
    step: "WHY JLT / 04",
    title: ["Metro on", "the doorstep."],
    copy: "JLT Metro on the Red Line links the community to Marina, Downtown and the airport line, which matters for tenants as much as for buyers.",
    image: "/assets/dubai-metro.jpg",
    alt: "A Dubai Metro train on an elevated track with the Burj Khalifa behind it",
  },
];

const types = [
  {
    className: "type-card type-a",
    index: "01 / APARTMENTS",
    title: "Apartments",
    image: "/assets/courtyard-apartments.jpg",
    alt: "Balconied apartment buildings around a courtyard",
  },
  {
    className: "type-card type-b",
    index: "02 / COMMERCIAL",
    title: "Offices",
    image: "/assets/night-towers.jpg",
    alt: "A commercial podium at the base of two towers",
  },
  {
    className: "type-card type-c",
    index: "03 / OFF-PLAN",
    title: "New projects",
    image: "/assets/twin-towers-dusk.jpg",
    alt: "A new twin-tower project at sunset",
  },
];

const steps = [
  {
    num: "01",
    title: "Set the brief",
    kicker: "Before a single listing",
    copy: "Budget, bedrooms, buy or lease, and whether you need a home, a rental yield or an office in DMCC.",
  },
  {
    num: "02",
    title: "Shortlist the area",
    kicker: "Four places, one pick",
    copy: "We compare JLT with Marina, Business Bay and Downtown on price, service charges, metro access and who actually lives there.",
  },
  {
    num: "03",
    title: "Agree the next step",
    kicker: "Facts before you commit",
    copy: "Viewings, an offer, a payment plan or a landlord brief — with fees, handover and visa questions answered before you sign.",
  },
];

const questions = [
  {
    q: "Can foreigners buy property in Dubai?",
    a: "Yes. Foreign buyers can purchase freehold property in designated areas, including Jumeirah Lake Towers, Dubai Marina, Business Bay and Downtown. Ownership still depends on the title of the specific unit.",
  },
  {
    q: "How does off-plan buying work?",
    a: "You reserve with the developer and pay on a published plan. Instalments are paid into a project escrow account until handover. We walk through the schedule, service charges and what is included before you sign.",
  },
  {
    q: "Does a purchase qualify for a UAE Golden Visa?",
    a: "A property investment can support a Golden Visa application when it meets the current value threshold and the title is in the applicant's name. Rules change, so we check the latest requirement against your purchase.",
  },
  {
    q: "How do I list a property or start a search?",
    a: "Tell us whether you want to buy, rent or sell, and name a budget and area. This form keeps your note on screen for now — it is not delivered to an inbox yet.",
  },
];

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : false,
  );

  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = () => setMatches(media.matches);
    onChange();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

function StorySection() {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const stacked = useMediaQuery("(max-width: 820px)");
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (stacked) return;
    const next = Math.min(stories.length - 1, Math.floor(progress * 3.99));
    setActive((current) => (current === next ? current : next));
  });

  function goTo(index) {
    const track = trackRef.current;
    if (!track || stacked) {
      setActive(index);
      return;
    }
    const rect = track.getBoundingClientRect();
    const start = window.scrollY + rect.top;
    const length = Math.max(1, rect.height - window.innerHeight);
    window.scrollTo({
      top: start + (index / (stories.length - 1)) * length,
      behavior: "smooth",
    });
  }

  return (
    <section className="section story-section" id="invest">
      <div className="container">
        <SectionTop index="04" label="WHY JLT" kicker="LOCATION AND LIFESTYLE" />
        <div className="section-heading-row">
          <Title
            className="display-title"
            lines={[{ text: "Why buyers choose JLT." }]}
          />
          <p className="heading-description">
            Lakeside towers, a working free zone and a metro station — the practical reasons people buy and lease here.
          </p>
        </div>
      </div>
      <div className="story-track" ref={trackRef}>
        <div className="story-sticky">
          <div className="story-meta">
            <span>
              {String(active + 1).padStart(2, "0")} / 04
            </span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>
          <div className="story-cards">
            {stories.map((story, index) => {
              const on = stacked || index === active;
              return (
                <motion.article
                  key={story.step}
                  className="story-card"
                  aria-hidden={!on}
                  animate={
                    stacked
                      ? { opacity: 1, y: 0, scale: 1 }
                      : { opacity: on ? 1 : 0, y: on ? 0 : 28, scale: on ? 1 : 0.975 }
                  }
                  transition={{ duration: 0.62, ease }}
                  style={{ pointerEvents: on ? "auto" : "none", zIndex: on ? 2 : 0 }}
                >
                  <div className="story-image">
                    <img src={story.image} alt={story.alt} />
                  </div>
                  <div className="story-text">
                    <p className="story-step">{story.step}</p>
                    <h3>
                      {story.title[0]}
                      <br />
                      {story.title[1]}
                    </h3>
                    <p>{story.copy}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
          <div className="story-dots">
            {stories.map((story, index) => (
              <button
                key={story.step}
                type="button"
                aria-label={`Show perspective ${index + 1}`}
                aria-current={index === active ? "true" : undefined}
                className={index === active ? "active" : undefined}
                onClick={() => goTo(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Places() {
  const rail = useRef(null);
  const paused = useRef(false);

  const scrollByCard = (dir) => {
    const row = rail.current;
    const cards = [...(row?.querySelectorAll(".place-card") || [])];
    if (!row || cards.length < 2) return;
    const max = Math.max(0, row.scrollWidth - row.clientWidth);
    const origin = cards[0].offsetLeft;
    const pageWidth = Math.max(1, (cards[2] || cards[1]).offsetLeft - origin);
    const pages = Math.max(1, Math.ceil(cards.length / 2));
    let page = Math.round(row.scrollLeft / pageWidth) + dir;
    if (page >= pages) page = 0;
    if (page < 0) page = pages - 1;
    row.scrollTo({ left: Math.min(max, page * pageWidth), behavior: "smooth" });
  };

  useEffect(() => {
    const media = window.matchMedia("(max-width: 840px)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return undefined;
    const timer = window.setInterval(() => {
      if (!media.matches || paused.current) return;
      scrollByCard(1);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="section places-section" id="communities">
      <div className="container">
        <SectionTop index="03" label="ADVISORS" kicker="WHO YOU SPEAK TO" />
        <div className="section-heading-row">
          <Title
            className="display-title"
            lines={[{ text: "Property advisors." }]}
          />
          <p className="heading-description">
            One adviser for the brief, whether you are buying, leasing, reserving off-plan or listing a home.
          </p>
        </div>
      </div>
      <div
        className="place-rail"
        ref={rail}
        onPointerDown={() => {
          paused.current = true;
        }}
        onPointerUp={() => {
          window.setTimeout(() => {
            paused.current = false;
          }, 2800);
        }}
        onPointerCancel={() => {
          paused.current = false;
        }}
      >
        {places.map((place, i) => (
          <motion.article
            key={place.title}
            className="place-card"
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -8, transition: { duration: 0.45, ease, delay: 0 } }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease, delay: i * 0.06 }}
          >
            <div className="place-image">
              <img src={place.image} alt={place.alt} />
            </div>
            <div className="place-caption">
              <h3>{place.title}</h3>
              <p className="advisor-role">{place.role}</p>
              <p className="advisor-meta">{place.meta}</p>
              <span className="advisor-pill">{place.pill}</span>
            </div>
          </motion.article>
        ))}
      </div>
      <p className="small-disclaimer">
        An adviser confirms availability, fees and the next step when you enquire.
      </p>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="section question-section" id="faq">
      <div className="container faq-layout">
        <div>
          <SectionTop index="07" label="GOOD TO KNOW" kicker="BUYERS AND TENANTS" />
          <Title
            className="display-title"
            lines={[{ text: "Before you make an offer." }]}
          />
          <p className="faq-intro">
            Straight answers on foreign ownership, off-plan payments, the Golden Visa and how to start with us.
          </p>
        </div>
        <div className="faq-list">
          {questions.map((item, index) => {
            const isOpen = open === index;
            return (
              <div className="faq-item" key={item.q}>
                <button
                  className="faq-trigger"
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : index)}
                >
                  {item.q}
                  <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.3, ease }}>
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="faq-panel"
                      key="panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease }}
                      style={{ overflow: "hidden" }}
                    >
                      <p>{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [note, setNote] = useState("Preview form — submissions are not yet delivered to an inbox.");
  const [sent, setSent] = useState(false);

  function onSubmit(event) {
    event.preventDefault();
    setSent(true);
    setNote("Thank you for your interest. This preview form is not connected to a live inbox yet — no details were submitted.");
  }

  return (
    <section className="contact-section" id="contact">
      <div className="contact-photo" aria-hidden="true">
        <img src="/assets/villa-glass.jpg" alt="" />
        <div className="photo-fade" />
      </div>
      <div className="container contact-content">
        <div className="contact-layout">
          <div>
            <SectionTop index="08" label="SPEAK TO US" kicker="BUY · RENT · SELL" />
            <Title
              className="display-title"
              lines={[{ text: "Tell us the brief." }]}
            />
            <p>
              Budget, bedrooms and area are enough to start. An adviser can shortlist sale, lease or off-plan
              options in JLT and nearby communities.
            </p>
            <p className="contact-logo">
              HELEN AND SONS REALTY <span>• DUBAI</span>
            </p>
          </div>
          <motion.form
            className="enquiry-form"
            id="enquiry-form"
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease }}
          >
            <div className="form-title">
              REGISTER YOUR INTEREST
              <span aria-hidden="true">↗</span>
            </div>
            <label>
              Full name
              <input name="name" type="text" placeholder="Your full name" required autoComplete="name" />
            </label>
            <div className="form-row">
              <label>
                Email address
                <input name="email" type="email" placeholder="you@example.com" required autoComplete="email" />
              </label>
              <label>
                Phone number
                <input name="phone" type="tel" placeholder="+971 …" required autoComplete="tel" />
              </label>
            </div>
            <label>
              I'm interested in
              <select name="interest" required defaultValue="">
                <option value="" disabled>
                  Select an option
                </option>
                <option>Buying in JLT or nearby</option>
                <option>Renting an apartment</option>
                <option>Selling or listing a property</option>
                <option>Off-plan projects</option>
              </select>
            </label>
            <button className="button button-gold" type="submit">
              Send enquiry <span aria-hidden="true">↗</span>
            </button>
            <AnimatePresence mode="wait">
              <motion.p
                key={note}
                className="form-note"
                style={sent ? { color: "#f1d69d" } : undefined}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease }}
              >
                {note}
              </motion.p>
            </AnimatePresence>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function LaunchBoard() {
  const scroller = useRef(null);
  const paused = useRef(false);
  const [start, setStart] = useState(0);
  const [mobile, setMobile] = useState(false);
  const visible = [0, 1, 2].map((offset) => launches[(start + offset) % launches.length]);
  const cards = mobile ? launches : visible;

  const scrollByCard = (dir) => {
    const row = scroller.current;
    const card = row?.querySelector(".launch-card");
    if (!row || !card) return;
    const step = card.getBoundingClientRect().width + 12;
    const max = Math.max(0, row.scrollWidth - row.clientWidth);
    if (dir > 0 && row.scrollLeft >= max - 8) {
      row.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }
    const next = row.scrollLeft + dir * step;
    row.scrollTo({ left: Math.min(max, Math.max(0, next)), behavior: "smooth" });
  };

  const shift = (dir) => {
    if (mobile) {
      scrollByCard(dir);
      return;
    }
    setStart((value) => (value + dir + launches.length) % launches.length);
  };

  useEffect(() => {
    const media = window.matchMedia("(max-width: 840px)");
    const apply = () => setMobile(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return undefined;
    const timer = window.setInterval(() => {
      if (paused.current) return;
      if (mobile) scrollByCard(1);
      else setStart((value) => (value + 1) % launches.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [mobile]);

  return (
    <section
      className="section launch-board"
      id="about"
      onMouseEnter={() => {
        paused.current = true;
      }}
      onMouseLeave={() => {
        paused.current = false;
      }}
    >
      <div className="container">
        <div className="launch-head">
          <h2>Launches worth crossing town for.</h2>
          <div className="launch-tools">
            <a href="#lifestyle">See the shortlist <span aria-hidden="true">→</span></a>
            <button type="button" aria-label="Previous launch" onClick={() => shift(-1)}>
              ‹
            </button>
            <button type="button" aria-label="Next launch" onClick={() => shift(1)}>
              ›
            </button>
          </div>
        </div>
        <div
          className="launch-grid"
          ref={scroller}
          onPointerDown={() => {
            paused.current = true;
          }}
          onPointerUp={() => {
            window.setTimeout(() => {
              paused.current = false;
            }, 2800);
          }}
          onPointerCancel={() => {
            paused.current = false;
          }}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {cards.map((card) => (
              <motion.article
                key={card.title}
                className="launch-card"
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease }}
              >
                <a href="#contact">
                  <div className="launch-photo">
                    <img src={card.image} alt={card.alt} />
                    <span className="launch-badge">{card.badge}</span>
                    <span className="launch-place">{card.place}</span>
                  </div>
                  <div className="launch-body">
                    <p>{card.kicker}</p>
                    <h3>{card.title}</h3>
                    <span className="launch-pin">{card.pin}</span>
                    <div className="launch-chips">
                      {card.chips.map((chip) => (
                        <span key={chip}>{chip}</span>
                      ))}
                    </div>
                    <div className="launch-foot">
                      <p>
                        <small>Guide from</small>
                        {card.price}
                      </p>
                      <span>Ask us →</span>
                    </div>
                  </div>
                </a>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
        <p className="launch-note">Guide figures only. Live prices and availability are confirmed when you enquire.</p>
      </div>
    </section>
  );
}

export function PageSections() {
  return (
    <>
      <LaunchBoard />

      <section className="section journey-section" id="journeys">
        <div className="container">
          <SectionTop index="02" label="WHAT WE DO" kicker="BUY, RENT, OFF-PLAN" />
          <div className="section-heading-row">
            <Title
              className="display-title"
              lines={[{ text: "Sale, lease or a new launch." }]}
            />
            <p className="heading-description">
              Same advice whether you are moving in, letting a unit, or reserving off-plan on a payment plan.
            </p>
          </div>
          <div className="journey-grid">
            {journeys.map((card, index) => (
              <motion.a
                key={card.index}
                className="journey-card"
                href={card.href}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, ease, delay: index * 0.1 }}
              >
                <img src={card.image} alt={card.alt} />
                <div className="journey-tint" />
                <span className="journey-index">{card.index}</span>
                <div className="journey-info glass-dark">
                  <p>{card.kicker}</p>
                  <h3>{card.title}</h3>
                  <span className="circle-arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <Places />
      <StorySection />

      <section className="section discover-section" id="lifestyle">
        <div className="container">
          <SectionTop index="05" label="PROPERTY TYPES" kicker="APARTMENTS AND OFFICES" />
          <div className="section-heading-row">
            <Title
              className="display-title"
              lines={[{ text: "What clients actually ask for." }]}
            />
          </div>
          <div className="types-grid">
            {types.map((type, index) => (
              <motion.a
                key={type.index}
                className={type.className}
                href="#communities"
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.75, ease, delay: index * 0.08 }}
              >
                <img src={type.image} alt={type.alt} />
                <span className="type-index">{type.index}</span>
                <div className="type-title glass-dark">
                  <h3>{type.title}</h3>
                  <span aria-hidden="true">↗</span>
                </div>
              </motion.a>
            ))}
          </div>
          <p className="types-footnote">
            Images show Dubai locations, not a specific unit currently for sale.
          </p>
        </div>
      </section>

      <section className="section advisory-section" id="approach">
        <div className="container">
          <SectionTop index="06" label="HOW WE WORK" kicker="FROM BRIEF TO OFFER" />
          <div className="section-heading-row">
            <Title
              className="display-title"
              lines={[{ text: "Advice before the viewing." }]}
            />
            <p className="heading-description">
              Listings come last. First we match the money, the tenure and the street.
            </p>
          </div>
          <div className="advisory-grid">
            {steps.map((step, index) => (
              <motion.article
                key={step.num}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, transition: { duration: 0.4, ease, delay: 0 } }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.7, ease, delay: index * 0.1 }}
              >
                <div className="advisory-top">
                  <div className="advisory-num">{step.num}</div>
                  <span className="advisory-kicker">{step.kicker}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <Faq />
      <Contact />
    </>
  );
}
