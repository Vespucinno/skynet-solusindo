import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Counter, Reveal } from './ui'

function ClinicVisual() {
  return (
    <div className="case-visual visual-clinic" aria-hidden="true">
      <div className="case-dots" />
      <svg viewBox="0 0 480 360" fill="none">
        <circle cx="240" cy="180" r="148" stroke="rgba(255,255,255,.1)" strokeDasharray="3 7" />
        <circle cx="240" cy="180" r="108" stroke="rgba(255,255,255,.08)" strokeDasharray="3 7" />
        <circle cx="240" cy="180" r="68" fill="rgba(11,11,232,.25)" />
        {Array.from({ length: 14 }).map((_, index) => {
          const angle = (index / 14) * Math.PI * 2 - Math.PI / 2
          const radius = index % 2 === 0 ? 134 : 98
          const x = 240 + Math.cos(angle) * radius
          const y = 180 + Math.sin(angle) * radius
          return (
            <g key={index}>
              <path
                d={`M240 180 L${x} ${y}`}
                stroke="rgba(255,255,255,.18)"
                strokeWidth="0.9"
                strokeDasharray="2 5"
              />
              <circle cx={x} cy={y} r="8" fill="rgba(201,246,111,.12)" />
              <circle cx={x} cy={y} r="3" fill="#f7f8f4" />
            </g>
          )
        })}
        <circle cx="240" cy="180" r="25" fill="#0b0be8" stroke="rgba(255,255,255,.7)" />
        <circle cx="240" cy="180" r="7" fill="#c9f66f" />
        <circle cx="240" cy="180" r="38" stroke="rgba(201,246,111,.35)" strokeWidth="1" />
        <text x="240" y="232" textAnchor="middle" className="case-svg-label">
          CORE · JAKARTA
        </text>
        <text x="402" y="70" textAnchor="middle" className="case-svg-label">
          CLINIC 07
        </text>
        <text x="86" y="300" textAnchor="middle" className="case-svg-label">
          CLINIC 12
        </text>
      </svg>
      <span className="case-chip">
        <i />
        14 / 14 online
      </span>
      <span className="case-visual-note">Ring topology · automatic failover</span>
    </div>
  )
}

function BranchVisual() {
  return (
    <div className="case-visual visual-branch" aria-hidden="true">
      <div className="case-dots" />
      <div className="branch-top">
        <span className="mono-label">Branch estate</span>
        <span className="mono-label">62 / 62</span>
      </div>
      <div className="branch-grid">
        {Array.from({ length: 63 }).map((_, index) => (
          <span
            key={index}
            className={
              index % 7 === 2 || index % 11 === 5 ? 'branch-cell is-live' : 'branch-cell'
            }
          />
        ))}
      </div>
      <span className="case-chip">
        <i />
        Migrated · 1 weekend
      </span>
    </div>
  )
}

function WifiVisual() {
  const bars = [32, 46, 40, 58, 52, 66, 61, 78, 72, 86, 81, 94]
  return (
    <div className="case-visual visual-wifi" aria-hidden="true">
      <div className="case-dots" />
      <div className="wifi-top">
        <span className="mono-label">Scans per hour</span>
        <span className="mono-label">Peak 94k</span>
      </div>
      <div className="wifi-chart">
        {bars.map((height, index) => (
          <span
            key={index}
            className={index > 8 ? 'wifi-bar is-peak' : 'wifi-bar'}
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
      <div className="wifi-axis">
        <span>06:00</span>
        <span>12:00</span>
        <span>18:00</span>
        <span>00:00</span>
      </div>
      <span className="case-chip">
        <i />
        Zero dropped scans
      </span>
    </div>
  )
}

type CaseStudy = {
  sector: string
  year: string
  metric: string
  metricLabel: string
  title: string
  copy: string
  result: string
  visual: ReactNode
  featured?: boolean
}

const cases: CaseStudy[] = [
  {
    sector: 'Healthcare · 14 sites',
    year: '2025',
    metric: '99.99%',
    metricLabel: 'uptime across nine months',
    title: 'A hospital group that stopped losing sleep over the network.',
    copy: 'An ageing MPLS estate was failing between clinics and the central EMR. We redesigned the core, added redundant SD-WAN paths, and moved 14 sites over without a single clinic closing.',
    result: 'Zero unplanned outages since go-live.',
    visual: <ClinicVisual />,
    featured: true,
  },
  {
    sector: 'Banking · 62 branches',
    year: '2024',
    metric: '62',
    metricLabel: 'branches in one weekend',
    title: 'From nine sites to sixty-two — without an outage.',
    copy: 'A regional bank needed every branch on one secure, auditable WAN. We staged the migration, automated rollback, and cut over branch groups overnight.',
    result: '40% lower WAN spend.',
    visual: <BranchVisual />,
  },
  {
    sector: 'Logistics · 3 warehouses',
    year: '2025',
    metric: '1.2M',
    metricLabel: 'scans handled every day',
    title: 'Warehouse Wi-Fi that keeps pace with the floor.',
    copy: 'Scanners were dropping sessions at every shift change. A full RF survey and a high-density redesign fixed the dead zones — and the support tickets.',
    result: 'No connectivity tickets in 4 months.',
    visual: <WifiVisual />,
  },
]

export function Work() {
  return (
    <section className="section section-ink work" id="work" aria-labelledby="work-title">
      <div className="container">
        <Reveal>
          <div className="section-head split">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2 id="work-title">
                Proof, in <span className="text-lime">production.</span>
              </h2>
            </div>
            <div className="head-side">
              <p className="lead">
                We don’t sell diagrams. These are live networks carrying real
                transactions, patients, and parcels — measured long after the
                handover meeting.
              </p>
              <a className="link-arrow" href="#contact">
                Ask about a similar project
              </a>
            </div>
          </div>
        </Reveal>

        <div className="case-grid">
          {cases.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 0.06}
              className={item.featured ? 'case-wrap case-wrap--wide' : 'case-wrap'}
            >
              <article className={`case-card${item.featured ? ' case-card--featured' : ''}`}>
                {item.visual}
                <div className="case-body">
                  <div className="case-kicker">
                    <span>{item.sector}</span>
                    <span>{item.year}</span>
                  </div>
                  <div className="case-metric">
                    <strong>{item.metric}</strong>
                    <span>{item.metricLabel}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                  <div className="case-foot">
                    <span className="case-result">{item.result}</span>
                    <span className="case-arrow" aria-hidden="true">
                      <ArrowUpRight size={17} strokeWidth={2.2} />
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="work-metrics">
            <div>
              <strong>0</strong>
              <span>Unplanned outages across managed sites in 2025</span>
            </div>
            <div>
              <strong>
                <Counter to={62} />
              </strong>
              <span>Branches migrated in a single weekend</span>
            </div>
            <div>
              <strong>
                <Counter to={14} />
              </strong>
              <span>Clinics on one resilient topology</span>
            </div>
            <div>
              <strong>
                <Counter to={1.2} decimals={1} suffix="M" />
              </strong>
              <span>Scans routed daily without a drop</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
