import { ArrowUpRight, ShieldCheck } from 'lucide-react'
import { Crosshair, Reveal } from './ui'

const steps = [
  {
    index: '01',
    title: 'Audit',
    copy: 'We map what you actually have: links, devices, dependencies, and the risks nobody documented. You get a plain-language findings report.',
    tag: 'Days 1–3',
  },
  {
    index: '02',
    title: 'Design',
    copy: 'A topology engineered around your traffic, budget, and growth plan. Redundancy is included by default — not sold as an upgrade.',
    tag: 'Days 3–10',
  },
  {
    index: '03',
    title: 'Deploy',
    copy: 'Staged cutovers, after-hours windows, and a rollback plan for every change. We don’t leave until the monitoring is green.',
    tag: 'Weeks 2–4',
  },
  {
    index: '04',
    title: 'Operate',
    copy: '24/7 monitoring, patch management, and a named engineer who knows your network by name. Quarterly reviews keep it sharp.',
    tag: 'Ongoing',
  },
]

export function Process() {
  return (
    <section
      className="section section-blue process"
      id="process"
      aria-labelledby="process-title"
    >
      <Crosshair className="process-cross" color="rgba(255,255,255,.5)" />
      <div className="container">
        <Reveal>
          <div className="section-head split">
            <div>
              <p className="eyebrow">How we work</p>
              <h2 id="process-title">
                From first call to steady state in 30 days.
              </h2>
            </div>
            <div className="head-side">
              <p className="lead">
                No six-month discovery theatre. A clear scope, a named
                engineer, and a date you can hold us to.
              </p>
              <span className="process-pill">Average onboarding: 28 days</span>
            </div>
          </div>
        </Reveal>

        <div className="process-grid">
          {steps.map((step, index) => (
            <Reveal key={step.index} delay={index * 0.06}>
              <article className="process-step">
                <span className="process-num" aria-hidden="true">
                  {step.index}
                </span>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
                <span className="process-tag">{step.tag}</span>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="process-guarantee">
            <span className="guarantee-icon" aria-hidden="true">
              <ShieldCheck size={22} strokeWidth={1.8} />
            </span>
            <p>
              <strong>An SLA with teeth.</strong> If we miss a contracted
              response or uptime target, that month is on us.
            </p>
            <a className="guarantee-link" href="#contact">
              Read the SLA
              <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
