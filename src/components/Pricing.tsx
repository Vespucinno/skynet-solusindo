import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'
import { useState } from 'react'
import { Reveal } from './ui'

type Billing = 'monthly' | 'annual'

const plans = [
  {
    name: 'Essential',
    tagline: 'For a single office that needs to stay up.',
    monthly: '4,5',
    annual: '3,8',
    unit: 'jt',
    features: [
      'Up to 1 site / 150 devices',
      '8×5 remote support',
      '24/7 automated monitoring',
      'Monthly health report',
      'Firmware & patch management',
      'One on-site visit per quarter',
    ],
    cta: 'Start with Essential',
    featured: false,
  },
  {
    name: 'Scale',
    tagline: 'For multi-site teams with no room for downtime.',
    monthly: '12',
    annual: '10,2',
    unit: 'jt',
    features: [
      'Up to 5 sites / 1,000 devices',
      '24/7 NOC + 15-min P1 response',
      'SD-WAN & failover management',
      'Named senior engineer',
      'Monthly on-site visit',
      'Quarterly security review',
    ],
    cta: 'Choose Scale',
    featured: true,
  },
  {
    name: 'Enterprise',
    tagline: 'For regulated networks and critical infrastructure.',
    monthly: null,
    annual: null,
    unit: '',
    features: [
      'Unlimited sites & devices',
      'Dedicated engineering pod',
      'Contracted 99.99% uptime SLA',
      'Compliance & audit support',
      '4-hour on-site response',
      'Custom reporting & integrations',
    ],
    cta: 'Book a scoping call',
    featured: false,
  },
]

const included = [
  'Full asset inventory',
  'Documented topology',
  'Monthly health report',
  'Named engineer',
  'No lock-in',
]

function Price({
  monthly,
  annual,
  unit,
  billing,
}: {
  monthly: string | null
  annual: string | null
  unit: string
  billing: Billing
}) {
  if (!monthly || !annual) {
    return (
      <div className="plan-price">
        <span className="plan-price-custom">Let’s talk</span>
        <span className="plan-price-period">scoped to your estate</span>
      </div>
    )
  }

  const value = billing === 'monthly' ? monthly : annual

  return (
    <div className="plan-price">
      <span className="plan-currency">Rp</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={`${value}-${billing}`}
          className="plan-price-value"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
      <span className="plan-price-unit">{unit}</span>
      <span className="plan-price-period">
        / month{billing === 'annual' ? ', billed yearly' : ''}
      </span>
    </div>
  )
}

export function Pricing() {
  const [billing, setBilling] = useState<Billing>('monthly')

  return (
    <section
      className="section section-paper pricing"
      id="pricing"
      aria-labelledby="pricing-title"
    >
      <div className="container">
        <Reveal>
          <div className="section-head split pricing-head">
            <div>
              <p className="eyebrow">Managed plans</p>
              <h2 id="pricing-title">
                Clear scopes. <span className="text-blue">Clear monthly.</span>
              </h2>
            </div>
            <div className="head-side pricing-side">
              <p className="lead">
                One predictable fee for monitoring, support, and a team that
                knows your network. No surprise project invoices.
              </p>
              <div className="billing-toggle" role="group" aria-label="Billing period">
                <button
                  type="button"
                  className={billing === 'monthly' ? 'is-active' : ''}
                  aria-pressed={billing === 'monthly'}
                  onClick={() => setBilling('monthly')}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  className={billing === 'annual' ? 'is-active' : ''}
                  aria-pressed={billing === 'annual'}
                  onClick={() => setBilling('annual')}
                >
                  Annual
                  <span className="save-pill">−15%</span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="included-row">
            <span className="included-label">Every plan includes</span>
            <div className="included-chips">
              {included.map((item) => (
                <span key={item}>
                  <Check size={12} strokeWidth={2.8} aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="plans">
          {plans.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 0.07} className="plan-wrap">
              <article className={`plan${plan.featured ? ' plan--featured' : ''}`}>
                {plan.featured && (
                  <span className="plan-badge">Most chosen</span>
                )}
                <div className="plan-head">
                  <h3>{plan.name}</h3>
                  <p>{plan.tagline}</p>
                </div>

                <Price
                  monthly={plan.monthly}
                  annual={plan.annual}
                  unit={plan.unit}
                  billing={billing}
                />

                <a
                  className={`btn btn-block ${
                    plan.featured ? 'btn-lime' : 'btn-outline-dark'
                  }`}
                  href="#contact"
                >
                  {plan.cta}
                  <span className="btn-arrow" aria-hidden="true">
                    <ArrowUpRight size={14} strokeWidth={2.4} />
                  </span>
                </a>

                <ul className="plan-features">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <Check size={14} strokeWidth={2.6} aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {plan.featured && (
                  <p className="plan-note">
                    Includes 24/7 NOC access and quarterly capacity planning.
                  </p>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12}>
          <div className="pricing-foot">
            <p>
              Prices in Indonesian Rupiah, excluding VAT, hardware, and ISP
              circuits. Annual plans are billed upfront and save 15%. Minimum
              term: three months.
            </p>
            <div className="project-quote">
              <span>
                <strong>Need a one-time build?</strong>
                Fixed-scope design &amp; deployment from Rp 25jt.
              </span>
              <a className="link-arrow" href="#contact">
                Request a quote
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
