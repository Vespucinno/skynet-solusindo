import {
  Activity,
  ArrowUpRight,
  Cloud,
  LifeBuoy,
  Network,
  ShieldCheck,
  Wifi,
} from 'lucide-react'
import { Reveal } from './ui'

const services = [
  {
    icon: Network,
    title: 'Network Design & Deployment',
    copy: 'Site surveys, structured cabling, and Wi-Fi engineered for every corner. Designed, installed, documented, and handed over clean.',
    tags: ['LAN / WAN', 'Wi-Fi 6E', 'Cabling'],
  },
  {
    icon: Activity,
    title: 'Managed Network Operations',
    copy: 'A 24/7 NOC watching every link, switch, and access point. We resolve issues before your team ever notices them.',
    tags: ['NOC', 'Monitoring', 'SLA'],
  },
  {
    icon: ShieldCheck,
    title: 'Cybersecurity & Compliance',
    copy: 'Zero-trust segmentation, firewall hardening, and audit-ready evidence for OJK, ISO 27001, and internal security reviews.',
    tags: ['Zero trust', 'Firewall', 'Audit'],
  },
  {
    icon: Wifi,
    title: 'Connectivity & SD-WAN',
    copy: 'Multi-ISP failover, SD-WAN, and last-mile procurement. One provider, one bill, and no dead air between branches.',
    tags: ['SD-WAN', 'Failover', 'ISP'],
  },
  {
    icon: Cloud,
    title: 'Cloud & Data Center',
    copy: 'Hybrid cloud networking, colocation, and virtualization that scales with demand — without re-architecting the business.',
    tags: ['Hybrid cloud', 'Colocation'],
  },
  {
    icon: LifeBuoy,
    title: 'On-Site Field Support',
    copy: 'Certified engineers in Jakarta, Surabaya, and Bali. Four-hour on-site response for critical infrastructure.',
    tags: ['4-hour response', 'Spare parts'],
  },
]

export function Services() {
  return (
    <section
      className="section section-white services"
      id="services"
      aria-labelledby="services-title"
    >
      <div className="container">
        <Reveal>
          <div className="section-head split">
            <div>
              <p className="eyebrow">What we do</p>
              <h2 id="services-title">
                Everything between your team and the internet{' '}
                <span className="no-break">
                  — <span className="text-blue">handled.</span>
                </span>
              </h2>
            </div>
            <div className="head-side">
              <p className="lead">
                From the cable in the wall to the failover route between
                cities, Skynet owns the layer your business runs on. One
                accountable partner, not five vendors pointing at each other.
              </p>
              <a className="link-arrow" href="#contact">
                Start with a free audit
              </a>
            </div>
          </div>
        </Reveal>

        <div className="services-grid">
          {services.map(({ icon: Icon, title, copy, tags }, index) => (
            <Reveal key={title} delay={index * 0.05}>
              <article className="service-card">
                <div className="service-top">
                  <span className="service-icon" aria-hidden="true">
                    <Icon size={21} strokeWidth={1.8} />
                  </span>
                  <span className="service-index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="service-content">
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
                <div className="service-foot">
                  <div className="service-tags">
                    {tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <a className="service-link" href="#contact" aria-label={`Discuss ${title}`}>
                    Scope this service
                    <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="audit-band">
            <div className="audit-copy">
              <span className="mono-label">No commitment · 5 business days</span>
              <h3>We’ll find the weak links before they find you.</h3>
              <p>
                A senior engineer maps your topology, tests your failover, and
                hands you a prioritized risk report — free for qualified
                organizations.
              </p>
            </div>
            <a className="btn btn-lime" href="#contact">
              Request the audit
              <span className="btn-arrow" aria-hidden="true">
                <ArrowUpRight size={15} strokeWidth={2.4} />
              </span>
            </a>
            <div className="audit-mark" aria-hidden="true">
              <Network size={110} strokeWidth={0.6} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
