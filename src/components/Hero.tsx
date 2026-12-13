import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown,
  ArrowUpRight,
  Boxes,
  Building2,
  Database,
  HeartPulse,
  Landmark,
  Lock,
  ShieldCheck,
  Truck,
} from 'lucide-react'
import { Counter, Crosshair } from './ui'

const trust = [
  { name: 'Bank Nusantara', Icon: Landmark },
  { name: 'Medika Group', Icon: HeartPulse },
  { name: 'KirimCepat', Icon: Truck },
  { name: 'Garuda Logistik', Icon: Boxes },
  { name: 'Nusadata', Icon: Database },
  { name: 'Prima Koperasi', Icon: Building2 },
]

const nodes = [
  { x: 64, y: 54, label: 'MEDAN' },
  { x: 146, y: 30, label: 'JKT-EDGE' },
  { x: 312, y: 40, label: 'SURABAYA' },
  { x: 372, y: 118, label: 'BALI' },
  { x: 306, y: 198, label: 'MAKASSAR' },
  { x: 196, y: 212, label: 'BANDUNG' },
  { x: 88, y: 190, label: 'SEMARANG' },
  { x: 32, y: 120, label: 'PALEMBANG' },
]

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
}

export function Hero() {
  const reduce = useReducedMotion()

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-dots dot-field" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <span className="hero-rule hero-rule-a" aria-hidden="true" />
      <span className="hero-rule hero-rule-b" aria-hidden="true" />
      <Crosshair className="hero-cross hero-cross-a" color="rgba(255,255,255,.55)" />
      <Crosshair className="hero-cross hero-cross-b" color="rgba(255,255,255,.55)" />

      <div className="container">
        <div className="hero-grid">
          <motion.div
            className="hero-copy"
            variants={container}
            initial="hidden"
            animate="show"
          >
      
            <motion.h1 id="hero-title" variants={fadeUp}>
              Networks that
              <br />
              <span className="text-lime">never blink.</span>
            </motion.h1>

            <motion.p className="hero-lead" variants={fadeUp}>
              We design, deploy, and run enterprise networks for banks,
              hospitals, and logistics teams across Indonesia — so your
              business stays online, secure, and ready for whatever comes next.
            </motion.p>

            <motion.div className="hero-actions" variants={fadeUp}>
              <a className="btn btn-lime" href="#contact">
                Get a free network audit
                <span className="btn-arrow" aria-hidden="true">
                  <ArrowUpRight size={15} strokeWidth={2.4} />
                </span>
              </a>
              <a className="btn btn-outline-light" href="#work">
                See our work
                <ArrowDown size={15} aria-hidden="true" />
              </a>
            </motion.div>

            <motion.div className="hero-meta" variants={fadeUp}>
              <div>
                <strong>99.99%</strong>
                <span>Uptime SLA</span>
              </div>
              <div>
                <strong>24/7</strong>
                <span>NOC coverage</span>
              </div>
              <div>
                <strong>350+</strong>
                <span>Sites managed</span>
              </div>
              <div>
                <strong>14 min</strong>
                <span>Critical response</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={reduce ? false : { opacity: 0, y: 36, scale: 0.97 }}
            animate={reduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="console">
              <div className="console-bar">
                <span className="console-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="console-url">
                  <Lock size={10} aria-hidden="true" />
                  noc.skynetsolusindo.id
                </span>
                <span className="console-live">
                  <i aria-hidden="true" />
                  live
                </span>
              </div>

              <div className="console-body">
                <div className="console-head">
                  <div>
                    <span className="mono-label">Network health</span>
                    <h3>All systems nominal</h3>
                  </div>
                  <span className="console-status">Operational</span>
                </div>

                <div className="uptime-row">
                  <div className="uptime-figure">
                    <span className="mono-label">30-day uptime</span>
                    <div className="uptime-value">
                      <Counter to={99.99} decimals={2} />
                      <span>%</span>
                    </div>
                  </div>
                  <div className="sparkline" aria-hidden="true">
                    <svg viewBox="0 0 156 56" fill="none">
                      <defs>
                        <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="#c9f66f" stopOpacity="0.28" />
                          <stop offset="1" stopColor="#c9f66f" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0 44 12 40 24 41 36 33 48 36 60 28 72 31 84 21 96 25 108 18 120 22 132 12 144 16 156 9V56H0Z"
                        fill="url(#sparkFill)"
                      />
                      <path
                        d="M0 44 12 40 24 41 36 33 48 36 60 28 72 31 84 21 96 25 108 18 120 22 132 12 144 16 156 9"
                        stroke="#c9f66f"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="156" cy="9" r="2.6" fill="#c9f66f" />
                    </svg>
                    <div className="sparkline-meta">
                      <span>Jul 01</span>
                      <span>Today</span>
                    </div>
                  </div>
                </div>

                <div className="topo-wrap">
                  <div className="topo-head">
                    <span className="mono-label">Live topology · Ring 01</span>
                    <span className="topo-health">
                      <i aria-hidden="true" />
                      8 / 8 online
                    </span>
                  </div>
                  <svg
                    className="topo"
                    viewBox="0 0 404 238"
                    fill="none"
                    role="img"
                    aria-label="Network topology showing eight connected sites across Indonesia"
                  >
                    <defs>
                      <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0" stopColor="#c9f66f" stopOpacity="0.28" />
                        <stop offset="1" stopColor="#c9f66f" stopOpacity="0" />
                      </radialGradient>
                    </defs>

                    <circle cx="202" cy="113" r="74" stroke="rgba(255,255,255,.09)" strokeDasharray="3 6" />
                    <circle cx="202" cy="113" r="43" stroke="rgba(255,255,255,.13)" strokeDasharray="3 5" />
                    <circle cx="202" cy="113" r="62" fill="url(#hubGlow)" />

                    {nodes.map((node) => (
                      <path
                        key={`line-${node.label}`}
                        className="topo-path"
                        d={`M202 113 L${node.x} ${node.y}`}
                        stroke="rgba(255,255,255,.24)"
                        strokeWidth="1"
                      />
                    ))}

                    <circle cx="202" cy="113" r="15" fill="#0b0be8" stroke="rgba(255,255,255,.65)" />
                    <circle cx="202" cy="113" r="4.5" fill="#c9f66f" />
                    <circle className="topo-pulse" cx="202" cy="113" r="15" stroke="#c9f66f" strokeWidth="1" />

                    {nodes.map((node) => (
                      <g key={node.label}>
                        <circle cx={node.x} cy={node.y} r="7" fill="rgba(201,246,111,.1)" />
                        <circle cx={node.x} cy={node.y} r="2.8" fill="#f7f8f4" />
                        <text
                          className="topo-label"
                          x={node.x}
                          y={node.y + (node.y > 150 ? -12 : 17)}
                          textAnchor="middle"
                        >
                          {node.label}
                        </text>
                      </g>
                    ))}

                    <text className="topo-label topo-label--hub" x="202" y="139" textAnchor="middle">
                      JKT · HQ
                    </text>
                  </svg>
                  <div className="topo-float">
                    <span className="mono-label">Avg latency</span>
                    <strong>4 ms</strong>
                  </div>
                </div>

                <div className="console-metrics">
                  <div>
                    <span className="mono-label">Devices</span>
                    <strong>1,284</strong>
                  </div>
                  <div>
                    <span className="mono-label">Packet loss</span>
                    <strong>0.00%</strong>
                  </div>
                  <div>
                    <span className="mono-label">Open incidents</span>
                    <strong className="ok">0</strong>
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              className="floating-sla"
              animate={reduce ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="floating-icon" aria-hidden="true">
                <ShieldCheck size={17} strokeWidth={2} />
              </span>
              <span>
                <strong>99.99% SLA</strong>
                <span>Backed by contract</span>
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="trust">
        <div className="container trust-inner">
          <p className="trust-label">Trusted by teams that can’t afford downtime</p>
          <div className="marquee" aria-label="Selected clients">
            <div className="marquee-track">
              {[...trust, ...trust].map(({ name, Icon }, index) => (
                <span
                  className="trust-logo"
                  key={`${name}-${index}`}
                  aria-hidden={index >= trust.length || undefined}
                >
                  <Icon size={16} strokeWidth={1.7} aria-hidden="true" />
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
