"use client";

import Image from "next/image";
import { useMemo, useState, useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Page() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const year = useMemo(() => new Date().getFullYear(), []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;

    // Frontend-only: simulate success
    setDone(true);
  }

  return (
    <main className="relative overflow-hidden">
      {/* Background */}
      <MovingBackground />

      {/* Header */}
      <header className="relative z-10">
        <div className="mx-auto max-w-6xl px-4 pt-6">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="flex items-center justify-between rounded-2xl border border-white/10 bg-zinc-950/55 px-4 py-3 backdrop-blur-xl shadow-[0_0_0_1px_rgba(255,255,255,0.06)]"
          >
            <div className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="Align logo"
                width={40}
                height={40}
                priority
                className="h-10 w-10"
              />
              <div className="leading-tight">
                <div className="text-sm font-semibold tracking-tight">Align</div>
                {/* <div className="text-[11px] text-zinc-400 -mt-0.5">
                  align.army
                </div> */}
              </div>
            </div>

            <motion.a
              href="#waitlist"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-200 hover:bg-white/10 transition"
            >
              Join waitlist
            </motion.a>
          </motion.div>
        </div>
      </header>

      {/* Content */}
      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col px-4">
        {/* Hero */}
        <section className="flex flex-1 items-center pt-10 pb-12">
          <div className="grid w-full gap-10 lg:grid-cols-2 lg:items-center">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.05 }}
              className="max-w-xl"
            >
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease, delay: 0.15 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300 backdrop-blur"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_18px_rgba(52,211,153,0.45)]" />
                Launching soon • Canada-first • Private beta
              </motion.div>

              <h1 className="text-balance mt-6 text-5xl font-semibold tracking-tight md:text-7xl leading-[1.02]">
                Date people{" "}
                <span className="relative inline-block">
                  <span className="absolute -inset-1 rounded-xl bg-gradient-to-r from-lime-400/15 via-emerald-400/10 to-cyan-400/15 blur-xl" />
                  <span className="relative bg-gradient-to-r from-lime-300 via-emerald-300 to-cyan-300 bg-clip-text text-transparent">
                    who actually lift.
                  </span>
                </span>
              </h1>

              <p className="mt-5 text-lg text-zinc-300 leading-relaxed">
                Align is a fitness-first dating app that matches you by{" "}
                <span className="text-zinc-100">routine</span>,{" "}
                <span className="text-zinc-100">goals</span>, and{" "}
                <span className="text-zinc-100">training style,</span> so it’s
                not random swiping. Just real compatibility.
              </p>

              <div id="waitlist" className="mt-8">
                <form
                  onSubmit={onSubmit}
                  className="flex flex-col gap-3 sm:flex-row sm:items-center"
                >
                  <div className="relative w-full">
                    <div className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-r from-lime-400/10 via-emerald-400/10 to-cyan-400/10 blur-lg" />
                    <input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      type="email"
                      placeholder="Enter your email for early access"
                      className="relative h-12 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none backdrop-blur focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/20"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileTap={{ scale: 0.98 }}
                    className="h-12 shrink-0 rounded-xl bg-white px-6 text-sm font-semibold text-zinc-950 hover:opacity-90 transition shadow-[0_18px_40px_rgba(255,255,255,0.12)]"
                  >
                    {done ? "You're on the list" : "Get early access"}
                  </motion.button>
                </form>

                <p className="mt-3 text-xs text-zinc-400">
                  No spam. One email when we’re ready. Unsubscribe anytime.
                </p>

                <div className="mt-6 flex flex-wrap gap-2 text-xs text-zinc-300">
                  <Tag>Match by routine</Tag>
                  <Tag>Fitness filters</Tag>
                  <Tag>Verified profiles</Tag>
                  <Tag>Built in Canada</Tag>
                </div>

                {/* Premium success confirmation */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={done ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                  transition={{ duration: 0.4, ease }}
                  className="mt-6"
                >
                  <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
                    <div className="relative">
                      <div className="absolute inset-0 rounded-full bg-emerald-400/30 blur-md" />
                      <div className="relative flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400/20">
                        <svg
                          viewBox="0 0 24 24"
                          className="h-4 w-4 text-emerald-300"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                        >
                          <path d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>

                    <div className="text-sm">
                      <div className="font-medium text-white">
                        You’re on the list
                      </div>
                      <div className="text-xs text-zinc-400">
                        We’ll email you before launch.
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Right */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease, delay: 0.12 }}
              className="relative"
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-lime-300/15 via-emerald-300/10 to-cyan-300/15 blur-2xl" />

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]"
              >
                <PreviewCard />
              </motion.div>

              <div className="mt-4 flex items-center justify-between text-xs text-zinc-400">
                <span>Private beta</span>
                <span>Toronto → Vancouver → Canada</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="pb-8 pt-2 text-xs text-zinc-500">
          © {year} Align. Built with discipline.
        </footer>
      </div>
    </main>
  );
}

function MovingBackground() {
  const ref = useRef<HTMLDivElement | null>(null);

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  const sx = useSpring(mx, { stiffness: 60, damping: 20, mass: 0.5 });
  const sy = useSpring(my, { stiffness: 60, damping: 20, mass: 0.5 });

  const x1 = useTransform(sx, [0, 1], [-40, 40]);
  const y1 = useTransform(sy, [0, 1], [-30, 30]);

  const x2 = useTransform(sx, [0, 1], [30, -30]);
  const y2 = useTransform(sy, [0, 1], [25, -25]);

  const x3 = useTransform(sx, [0, 1], [-20, 20]);
  const y3 = useTransform(sy, [0, 1], [30, -30]);

  useEffect(() => {
  const el = ref.current;
  if (!el) return;

  const onMove = (e: MouseEvent) => {
    const target = e.currentTarget as HTMLDivElement;
    const r = target.getBoundingClientRect();

    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;

    mx.set(Math.min(1, Math.max(0, px)));
    my.set(Math.min(1, Math.max(0, py)));
  };

  el.addEventListener("mousemove", onMove);
  return () => el.removeEventListener("mousemove", onMove);
}, [mx, my]);


  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-zinc-950" />

      {/* Aurora blobs */}
      <motion.div
        className="absolute left-1/2 top-[-220px] h-[600px] w-[600px] -translate-x-1/2 rounded-full blur-3xl"
        style={{ x: x1, y: y1 }}
        animate={{ scale: [1, 1.06, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="h-full w-full rounded-full bg-gradient-to-br from-lime-400/25 via-emerald-400/20 to-cyan-400/20" />
      </motion.div>

      <motion.div
        className="absolute right-[-160px] bottom-[-220px] h-[720px] w-[720px] rounded-full blur-3xl"
        style={{ x: x2, y: y2 }}
        animate={{ scale: [1, 1.05, 1], opacity: [0.65, 0.95, 0.65] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="h-full w-full rounded-full bg-gradient-to-br from-cyan-400/18 via-emerald-400/14 to-lime-400/18" />
      </motion.div>

      <motion.div
        className="absolute left-[-220px] bottom-[-120px] h-[520px] w-[520px] rounded-full blur-3xl"
        style={{ x: x3, y: y3 }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.55, 0.85, 0.55] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="h-full w-full rounded-full bg-gradient-to-br from-emerald-400/16 via-cyan-400/12 to-lime-400/14" />
      </motion.div>

      {/* Grid */}
      <div className="absolute inset-0 bg-grid opacity-[0.18]" />

      {/* Noise texture */}
      <div
        className="absolute inset-0 opacity-[0.08] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='.35'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/15 via-zinc-950/70 to-zinc-950" />
    </div>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
      {children}
    </span>
  );
}

function PreviewCard() {
  return (
    <div className="grid gap-4">
      {/* Top row */}
      <div className="flex items-center justify-between">
        <div className="relative h-10 w-10">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-lime-400/40 via-emerald-400/30 to-cyan-400/40 blur-md" />
          <div className="relative h-10 w-10 rounded-2xl overflow-hidden bg-black/40 border border-white/10">
            <Image
              src="/logo.png"
              alt="Align logo"
              width={40}
              height={40}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="text-xs text-zinc-400">Match Preview</div>
      </div>

      {/* Suggested match */}
      <div className="rounded-2xl border border-white/10 bg-zinc-950/30 p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold">Suggested match</div>
            <div className="text-xs text-zinc-400">
              Similar schedule • Similar goals • Similar style
            </div>
          </div>
          <div className="text-xs rounded-full bg-white/10 px-2 py-1">
            94% aligned
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
          <Pill label="Training" value="PPL" />
          <Pill label="Goal" value="Lean bulk" />
          <Pill label="Gym time" value="Evenings" />
        </div>
      </div>

      {/* Secondary: community as a bonus */}
      <div className="rounded-2xl border border-white/10 bg-zinc-950/30 p-4">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold">Gym talk (optional)</div>
          <div className="text-xs text-zinc-400">Boost your visibility</div>
        </div>

        <p className="mt-2 text-xs text-zinc-300 leading-relaxed">
          “Toronto lifters — drop your split. Let’s build a crew.”
        </p>

        <div className="mt-3 flex gap-2 text-xs text-zinc-400">
          <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1">
            #toronto
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1">
            #nutrition
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1">
            #recovery
          </span>
        </div>
      </div>
    </div>
  );
}

function Pill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-2">
      <div className="text-[10px] text-zinc-400">{label}</div>
      <div className="text-xs font-medium">{value}</div>
    </div>
  );
}
