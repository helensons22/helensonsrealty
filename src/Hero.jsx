import { useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useEffect, useRef } from "react";

function clamp(t) {
  return Math.max(0, Math.min(1, t));
}

function smoothstep(a, b, v) {
  const x = clamp((v - a) / (b - a));
  return x * x * (3 - 2 * x);
}

const VIDEO_DONE = 0.411;
const REVEAL_END = 0.575;
const VIDEO_START = 1.74;

function paintHero(hero, p) {
  const reveal = smoothstep(VIDEO_DONE, REVEAL_END, p);
  hero.style.setProperty("--hs-progress", p.toFixed(4));
  hero.style.setProperty("--hs-motion", "0");
  hero.style.setProperty("--hs-panel-opacity", reveal.toFixed(4));
  hero.style.setProperty("--hs-text-opacity", reveal.toFixed(4));
  hero.style.setProperty("--hs-blue", "0");
  hero.classList.toggle("hs-scrolled", p > 0.98);
}

export function HeroStage() {
  const stageRef = useRef(null);
  const heroRef = useRef(null);
  const reduce = useReducedMotion();
  const scrollP = useRef(0);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    scrollP.current = p;
    if (reduce || !heroRef.current) return;
    paintHero(heroRef.current, p);
  });

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const mobile = window.matchMedia("(max-width: 840px)").matches;
    const park = (video) => {
      if (!video || !video.duration || !mobile) return;
      const frame = Math.max(0, video.duration - 0.06);
      if (Math.abs(video.currentTime - frame) > 0.05) video.currentTime = frame;
    };
    const videos = hero.querySelectorAll(".hs-mobile-photo, .hs-cinema video");
    const onMeta = (event) => park(event.currentTarget);
    videos.forEach((video) => {
      video.addEventListener("loadedmetadata", onMeta);
      video.pause();
      if (video.readyState >= 1) park(video);
    });
    return () => videos.forEach((video) => video.removeEventListener("loadedmetadata", onMeta));
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || reduce) return;
    if (window.matchMedia("(max-width: 840px)").matches) return;
    const video = hero.querySelector(".hs-cinema video");
    if (!video) return;

    let raf = 0;
    let shown = VIDEO_START;
    let last = 0;
    let seeking = false;
    let pending = false;
    let running = false;

    const apply = (time) => {
      if (!video.duration) return;
      if (seeking) {
        pending = true;
        return;
      }
      if (Math.abs(video.currentTime - time) < 0.034) return;
      seeking = true;
      pending = false;
      video.currentTime = time;
    };

    const onSeeked = () => {
      seeking = false;
      if (pending || Math.abs(video.currentTime - shown) > 0.05) apply(shown);
    };

    const loop = (now) => {
      const duration = video.duration;
      if (!duration) {
        raf = requestAnimationFrame(loop);
        return;
      }
      const dt = last ? Math.min(0.048, (now - last) / 1000) : 0.016;
      last = now;
      const videoP = Math.min(1, scrollP.current / VIDEO_DONE);
      const span = Math.max(0.05, duration - VIDEO_START);
      const target = videoP >= 0.995 ? duration : VIDEO_START + videoP * span;
      shown += (target - shown) * (1 - Math.exp(-dt / 0.16));
      if (Math.abs(target - shown) < 0.03 || videoP >= 0.995) shown = target;
      apply(shown);
      const caughtUp = Math.abs(video.currentTime - target) < 0.05 && !seeking;
      if (caughtUp) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(loop);
    };

    const kick = () => {
      if (running) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(loop);
    };

    video.addEventListener("seeked", onSeeked);
    video.addEventListener("loadedmetadata", kick);
    window.addEventListener("scroll", kick, { passive: true });
    video.pause();
    if (video.readyState >= 1) kick();

    return () => {
      cancelAnimationFrame(raf);
      video.removeEventListener("seeked", onSeeked);
      video.removeEventListener("loadedmetadata", kick);
      window.removeEventListener("scroll", kick);
    };
  }, [reduce]);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const current = scrollYProgress.get();
    paintHero(hero, reduce ? 1 : current);
  }, [reduce, scrollYProgress]);

  return (
    <div className="hero-stage" ref={stageRef}>
      <section
        className="hero hs-hero"
        ref={heroRef}
        aria-label="Helen and Sons Realty — Dubai property"
      >
        <div className="hs-artboard">
          <div className="hs-cinema">
            <img className="hs-still" src="/assets/hero-frame.jpg" alt="" />
            <video
              className="hs-photo hs-scroll-video"
              src="/assets/hero-scroll.mp4?v=2"
              muted
              playsInline
              preload="auto"
              width="3840"
              height="2160"
            />
            <div className="hs-sheet" aria-hidden="true" />
            <video
              className="hs-photo hs-scroll-video hs-tower"
              src="/assets/hero-scroll.mp4?v=2"
              muted
              playsInline
              preload="auto"
              width="3840"
              height="2160"
              aria-hidden="true"
            />
            <p className="hs-kicker">Helen and Sons Realty — Buy, Rent, Sell and Off-plan</p>
            <nav className="hs-nav" aria-label="Main navigation">
              <a href="#top" className="hs-brand">
                HELEN &amp; SONS REALTY
              </a>
              <div className="hs-links">
                <a className="hs-active" href="#top">
                  Home
                </a>
                <a href="#journeys">Buy</a>
                <a href="#journeys">Rent</a>
                <a href="#contact">Sell</a>
                <a href="#lifestyle">Off-plan</a>
                <a href="#communities">Areas</a>
              </div>
              <a className="hs-contact" href="#contact">
                Contact <span aria-hidden="true">→</span>
              </a>
            </nav>
            <div className="hs-copy">
              <h1>
                Come for the <em>view.</em>
                <br />
                Stay for the address.
              </h1>
              <a className="hs-show" href="#approach">
                <span className="hs-play" aria-hidden="true">
                  ▶
                </span>
                <span>SEE HOW WE WORK</span>
              </a>
              <p>
                Buy, rent or invest across Dubai’s
                <br />
                lakes, marina and city districts —
                <br />
                with advice before the viewing.
              </p>
              <a className="hs-cta" href="#journeys">
                Find a property{" "}
                <span aria-hidden="true">→</span>
              </a>
            </div>
            <div className="hs-annotation">
              <span className="hs-line" />
              <strong>DUBAI WATERFRONT</strong>
              <span>Homes, offices and new launches</span>
            </div>
            <a className="hs-scroll-cue" href="#about">
              KEEP SCROLLING <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <div className="hs-mobile">
          <video
            className="hs-mobile-photo hs-scroll-video"
            src="/assets/hero-scroll.mp4?v=2"
            muted
            playsInline
            preload="auto"
            width="3840"
            height="2160"
          />
          <p className="hs-mobile-kicker">HELEN &amp; SONS REALTY — DUBAI PROPERTY</p>
          <div className="hs-mobile-card">
            <nav className="hs-mobile-nav" aria-label="Mobile hero navigation">
              <a href="#top">HELEN &amp; SONS REALTY</a>
              <a href="#contact">
                Enquire <span aria-hidden="true">→</span>
              </a>
            </nav>
            <h1>
              Come for the <em>view.</em>
              <br />
              Stay for the address.
            </h1>
            <p>
              Buy, rent or invest across Dubai’s lakes, marina and city districts — with advice before the viewing.
            </p>
            <a className="hs-mobile-cta" href="#journeys">
              Find a property <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="hs-mobile-note">
            <span className="hs-mobile-line" />
            <strong>DUBAI WATERFRONT</strong>
            <span>Homes, offices and new launches</span>
          </div>
          <a className="hs-mobile-show" href="#journeys">
            <span aria-hidden="true">▶</span> SEE HOW WE WORK
          </a>
          <span className="hs-mobile-scroll" aria-hidden="true">
            SCROLL TO EXPLORE ↓
          </span>
        </div>
      </section>
    </div>
  );
}
