import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Code2 } from "lucide-react";

const STATUS = [
  { from: 100, label: "Ready" },
  { from: 90, label: "Almost there" },
  { from: 60, label: "Compiling ideas" },
  { from: 30, label: "Loading assets" },
  { from: 0, label: "Initializing experience" },
];

const EASE_OUT = [0.22, 1, 0.36, 1];
const EASE_CURTAIN = [0.76, 0, 0.24, 1];

export default function Preloader({ onComplete, duration = 5000 }) {
  const reduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (!visible) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [visible]);

  useEffect(() => {
    const total = reduceMotion ? Math.min(duration, 800) : duration;
    const start = performance.now();
    let raf;
    let exitTimer;
    let shown = 0;
    let pageReady = document.readyState === "complete";

    const markReady = () => {
      pageReady = true;
    };
    if (!pageReady) window.addEventListener("load", markReady, { once: true });
    const failsafe = setTimeout(markReady, 6000);

    const tick = (now) => {
      const t = Math.min((now - start) / total, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const target = Math.min(eased * 100, pageReady ? 100 : 92);

      shown += (target - shown) * 0.2;
      if (target >= 100 && shown > 99.5) shown = 100;
      setProgress(Math.round(shown));

      if (shown >= 100) {
        // Hold on 100% for a beat, then lift the curtain.
        exitTimer = setTimeout(() => {
          setVisible(false);
          onCompleteRef.current?.();
        }, 450);
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(exitTimer);
      clearTimeout(failsafe);
      window.removeEventListener("load", markReady);
    };
  }, [duration, reduceMotion]);

  const status = STATUS.find((s) => progress >= s.from).label;

  const rise = reduceMotion ? 0 : 24;
  const blur = reduceMotion ? "blur(0px)" : "blur(8px)";

  const headline = {
    hidden: {},
    show: { transition: { staggerChildren: 0.14, delayChildren: 0.25 } },
  };
  const line = {
    hidden: { opacity: 0, y: rise, filter: blur },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: reduceMotion ? 0.2 : 0.8, ease: EASE_OUT },
    },
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          aria-busy="true"
          exit={reduceMotion ? { opacity: 0 } : { y: "-100%" }}
          transition={{
            duration: reduceMotion ? 0.3 : 0.9,
            ease: EASE_CURTAIN,
          }}
          className="fixed inset-0 z-[9999] flex items-center justify-center
          overflow-hidden bg-slate-950 text-slate-100
          selection:bg-cyan-400/30"
        >
          {/* Background grid */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(rgba(148,163,184,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.09) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
              maskImage:
                "radial-gradient(ellipse at center, black, transparent 72%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at center, black, transparent 72%)",
            }}
          />

          {/* Ambient glow */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[520px] w-[520px]
            -translate-x-1/2 -translate-y-1/2 rounded-full
            bg-cyan-500/15 blur-[140px]"
          />

          {/* Main content */}
          <div className="relative z-10 w-full max-w-2xl px-7 text-center">
            {/* Brand */}
            <motion.div
              initial={{ opacity: 0, y: reduceMotion ? 0 : -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
              className="mb-14 flex items-center justify-center gap-2.5"
            >
              <div
                className="flex h-9 w-9 items-center justify-center
                rounded-xl bg-cyan-400/10 text-cyan-300
                ring-1 ring-inset ring-cyan-400/30
                shadow-[0_0_24px_rgba(34,211,238,0.18)]"
              >
                <Code2 size={20} aria-hidden="true" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                Deep Bindal<span className="text-cyan-400">.</span>
              </span>
            </motion.div>

            {/* Heading */}
            <div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="mb-6 text-xs font-semibold uppercase
                tracking-[0.25em] text-cyan-400 sm:text-sm sm:tracking-[0.35em]"
              >
                Software Developer · Problem Solver
              </motion.p>

              <motion.h1
                variants={headline}
                initial="hidden"
                animate="show"
                className="text-4xl font-extrabold leading-[1.08]
                tracking-tight text-white sm:text-6xl md:text-7xl"
              >
                <motion.span variants={line} className="block">
                  Ideas into reality.
                </motion.span>
                <motion.span variants={line} className="block text-cyan-400">
                  One line at a time.
                </motion.span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.9 }}
                className="mx-auto mt-6 max-w-md text-sm leading-7
                text-slate-400 sm:text-base"
              >
                Crafting experiences, solving problems, and turning curiosity
                into code.
              </motion.p>
            </div>

            {/* Progress */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mx-auto mt-16 max-w-sm"
            >
              <div className="mb-3 flex items-center justify-between text-xs font-medium">
                <span className="text-slate-400">{status}</span>
                <span className="tabular-nums text-cyan-300">
                  {String(progress).padStart(2, "0")}%
                </span>
              </div>

              <div
                role="progressbar"
                aria-label="Loading"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
                className="relative h-[3px] rounded-full bg-white/10"
              >
                <div
                  className="h-full origin-left rounded-full
                  bg-gradient-to-r from-cyan-600 to-cyan-300"
                  style={{ transform: `scaleX(${progress / 100})` }}
                />
                {/* Glowing head */}
                <div
                  aria-hidden="true"
                  className="absolute top-1/2 h-2 w-2 -translate-x-1/2
                  -translate-y-1/2 rounded-full bg-cyan-100
                  shadow-[0_0_14px_3px_rgba(34,211,238,0.75)]"
                  style={{
                    left: `${progress}%`,
                    opacity: progress >= 100 ? 0 : 1,
                    transition: "opacity 0.3s",
                  }}
                />
              </div>
            </motion.div>
          </div>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="absolute inset-x-0 bottom-0 flex justify-center px-6
            pb-[max(1.5rem,env(safe-area-inset-bottom))]"
          >
            <span className="text-xs tracking-wider text-slate-500">
              DESIGNED & DEVELOPED BY DEEP BINDAL
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}