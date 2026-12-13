import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Plus } from 'lucide-react'
import { useState } from 'react'
import { Reveal } from './ui'

const faqs = [
  {
    question: 'How quickly can you start?',
    answer:
      'Managed onboarding usually starts within five business days of signature. If your network is unstable right now, emergency stabilization can start the same week — we keep capacity reserved for it.',
  },
  {
    question: 'What does the free audit actually include?',
    answer:
      'A senior engineer reviews your topology and configurations, tests failover paths, interviews your team, and delivers a prioritized risk report. It normally takes three to five business days and comes with no obligation.',
  },
  {
    question: 'We already have an internal IT team. Do you replace them?',
    answer:
      'No — we complement them. Your team keeps ownership of users and applications; we own the network, the security fabric, and 24/7 monitoring. Co-managed is our most common engagement model.',
  },
  {
    question: 'Do you work with our existing vendors and hardware?',
    answer:
      'Yes. We are certified across Cisco, Fortinet, MikroTik, and Ubiquiti. If your current equipment is sound, we will use it. If it is not, we will show you why with data — not a sales deck.',
  },
  {
    question: 'Which areas do you cover?',
    answer:
      'Direct field coverage in Greater Jakarta, Surabaya, and Bali. Remote operations run nationwide, with vetted field partners for on-site work in other provinces. Cross-border projects are evaluated case by case.',
  },
  {
    question: 'How does pricing work?',
    answer:
      'Managed plans are priced per site and device count, billed monthly or annually. Projects are fixed-scope after the audit. You will never receive an hourly invoice for work we did not agree to in advance.',
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="section section-paper faq" id="faq" aria-labelledby="faq-title">
      <div className="container">
        <div className="faq-grid">
          <Reveal className="faq-aside">
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-title">Answers before the first call.</h2>
            <p className="lead">
              The questions we hear from IT leads, CFOs, and operators before
              they hand over a network. If yours isn’t here, just ask.
            </p>
            <div className="faq-support">
              <span className="mono-label">No sales script</span>
              <h3>Send us your topology. We’ll tell you what we see.</h3>
              <p>
                A real engineer replies within one business day — even if the
                honest answer is that you don’t need us.
              </p>
              <a className="link-arrow" href="#contact">
                Ask an engineer
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="faq-list-wrap">
            <div className="faq-list">
              {faqs.map((item, index) => {
                const isOpen = open === index
                return (
                  <div
                    className={`faq-item${isOpen ? ' is-open' : ''}`}
                    key={item.question}
                  >
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${index}`}
                        id={`faq-trigger-${index}`}
                        onClick={() => setOpen(isOpen ? null : index)}
                      >
                        <span>{item.question}</span>
                        <span className="faq-icon" aria-hidden="true">
                          <Plus size={16} strokeWidth={2} />
                        </span>
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${index}`}
                          role="region"
                          aria-labelledby={`faq-trigger-${index}`}
                          className="faq-body-wrap"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <div className="faq-body">{item.answer}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>

            <a className="faq-more" href="#contact">
              Still have a question? Talk to a human
              <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
