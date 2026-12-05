import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1];

const view = { once: true, amount: 0.35 };

export function Title({ lines, className }) {
  return (
    <h2 className={className}>
      {lines.map((line, index) => (
        <motion.span
          key={line.text}
          className={line.muted ? "line muted" : "line"}
          style={{ display: "block" }}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={view}
          transition={{ duration: 0.8, ease, delay: index * 0.07 }}
        >
          {line.text}
        </motion.span>
      ))}
    </h2>
  );
}

export function SectionTop({ index, label, kicker, dark }) {
  return (
    <motion.div
      className={dark ? "section-top on-dark" : "section-top"}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={view}
      transition={{ duration: 0.7, ease }}
    >
      <p className="eyebrow">
        {index} / {label}
      </p>
      <span className="thin-rule" />
      <p className="eyebrow muted">{kicker}</p>
    </motion.div>
  );
}
