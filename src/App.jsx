import { MotionConfig } from "motion/react";
import { Header } from "./Header";
import { HeroStage } from "./Hero";
import { PageSections } from "./Sections";
import { GrandFooter } from "./Footer";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <div className="site-shell" id="top">
        <HeroStage />
        <div className="content-layer">
          <PageSections />
        </div>
      </div>
      <GrandFooter />
    </MotionConfig>
  );
}
