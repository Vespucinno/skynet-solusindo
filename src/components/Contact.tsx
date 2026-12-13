import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  LoaderCircle,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import { useState, type ChangeEvent, type FormEvent } from 'react'
import { sendAuditRequest } from '../lib/web3forms'
import { Crosshair, Reveal } from './ui'

const initialForm = {
  name: '',
  company: '',
  email: '',
  phone: '',
  service: 'Network audit',
  message: '',
}

const nextSteps = [
  'A 30-minute discovery call with a senior engineer',
  'A free network audit within five business days',
  'A fixed-scope proposal — no pressure, no retainer trap',
]

export function Contact() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>(
    'idle',
  )
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'sending') return

    setStatus('sending')
    setErrorMessage('')

    const result = await sendAuditRequest({
      name: form.name,
      company: form.company,
      email: form.email,
      phone: form.phone,
      service: form.service,
      message: form.message,
    })

    if (result.ok) {
      setStatus('success')
      return
    }

    setErrorMessage(result.message)
    setStatus('error')
  }

  const resetForm = () => {
    setForm(initialForm)
    setErrorMessage('')
    setStatus('idle')
  }

  const firstName = form.name.trim().split(' ')[0]

  return (
    <section
      className="section section-blue contact"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="contact-dots dot-field" aria-hidden="true" />
      <Crosshair className="contact-cross" color="rgba(255,255,255,.5)" />
      <div className="container">
        <div className="contact-grid">
          <Reveal>
            <div className="contact-copy">
              <p className="eyebrow">Let’s talk</p>
              <h2 id="contact-title">
                Tell us what’s keeping you <span className="text-lime">up at night.</span>
              </h2>
              <p className="lead">
                Slow links, failed audits, a network nobody fully understands —
                or simply outgrowing what you have. Send the messy version. We
                have seen worse.
              </p>

              <ul className="next-steps">
                {nextSteps.map((step, index) => (
                  <li key={step}>
                    <span className="step-num">{String(index + 1).padStart(2, '0')}</span>
                    {step}
                  </li>
                ))}
              </ul>

              <div className="contact-details">
                <a className="contact-line" href="mailto:hello@skynetsolusindo.id">
                  <span className="contact-icon" aria-hidden="true">
                    <Mail size={16} strokeWidth={1.9} />
                  </span>
                  <span>
                    <small>Email</small>
                    <strong>hello@skynetsolusindo.id</strong>
                  </span>
                  <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                </a>
                <a className="contact-line" href="https://wa.me/62085124002246">
                  <span className="contact-icon" aria-hidden="true">
                    <MessageCircle size={16} strokeWidth={1.9} />
                  </span>
                  <span>
                    <small>WhatsApp · fastest</small>
                    <strong>+62 851 2400 2246</strong>
                  </span>
                  <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                </a>
                <div className="contact-line contact-line--static">
                  <span className="contact-icon" aria-hidden="true">
                    <MapPin size={16} strokeWidth={1.9} />
                  </span>
                  <span>
                    <small>Head office</small>
                    <strong>Menara Kuningan, 18th Floor, Jakarta</strong>
                  </span>
                </div>
                <div className="contact-line contact-line--static">
                  <span className="contact-icon" aria-hidden="true">
                    <Clock size={16} strokeWidth={1.9} />
                  </span>
                  <span>
                    <small>Hours</small>
                    <strong>Mon–Fri 08:00–18:00 WIB · NOC 24/7</strong>
                  </span>
                </div>
              </div>

              <p className="contact-promise">
                <ShieldCheck size={15} strokeWidth={2} aria-hidden="true" />
                A real engineer replies within one business day. No sequence of
                sales emails.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="form-card">
              {status === 'success' ? (
                <div className="form-success" role="status" aria-live="polite">
                  <span className="success-icon" aria-hidden="true">
                    <CheckCircle2 size={32} strokeWidth={1.7} />
                  </span>
                  <p className="mono-label">Request received</p>
                  <h3>
                    Thanks{firstName ? `, ${firstName}` : ''} — an engineer is
                    on it.
                  </h3>
                  <p>
                    We’ll reply within one business day to schedule your
                    discovery call. Need us sooner? Message the NOC directly on
                    WhatsApp.
                  </p>
                  <div className="success-actions">
                    <a
                      className="btn btn-lime"
                      href="https://wa.me/62085124002246"
                    >
                      <MessageCircle size={15} strokeWidth={2} aria-hidden="true" />
                      WhatsApp the NOC
                    </a>
                    <button type="button" className="btn btn-outline-dark" onClick={resetForm}>
                      Send another request
                    </button>
                  </div>
                  <span className="success-note">
                    <Phone size={12} aria-hidden="true" /> +62 851 2400 2246
                  </span>
                </div>
              ) : (
                <>
                  <div className="form-head">
                    <div>
                      <span className="mono-label">Free network audit</span>
                      <h3>Request a callback</h3>
                    </div>
                    <span className="form-badge">
                      <i aria-hidden="true" />
                      Taking Q1 projects
                    </span>
                  </div>

                  <form onSubmit={handleSubmit} aria-busy={status === 'sending'}>
                    <div className="form-grid">
                      <div className="field">
                        <label htmlFor="name">Full name</label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="Rizky Pratama"
                          value={form.name}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="field">
                        <label htmlFor="company">Company</label>
                        <input
                          id="company"
                          name="company"
                          type="text"
                          autoComplete="organization"
                          placeholder="PT Nusantara Data"
                          value={form.company}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="field">
                        <label htmlFor="email">Work email</label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="you@company.co.id"
                          value={form.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="field">
                        <label htmlFor="phone">Phone / WhatsApp</label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="+62 812 3456 7890"
                          value={form.phone}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="field field--full">
                        <label htmlFor="service">What do you need?</label>
                        <select
                          id="service"
                          name="service"
                          value={form.service}
                          onChange={handleChange}
                        >
                          <option>Network audit</option>
                          <option>Managed network operations</option>
                          <option>Network design &amp; deployment</option>
                          <option>Cybersecurity &amp; compliance</option>
                          <option>Connectivity &amp; SD-WAN</option>
                          <option>On-site field support</option>
                          <option>Something else</option>
                        </select>
                      </div>
                      <div className="field field--full">
                        <label htmlFor="message">What’s going on?</label>
                        <textarea
                          id="message"
                          name="message"
                          rows={4}
                          placeholder="Sites, device count, current pain, timeline…"
                          value={form.message}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <input
                      type="checkbox"
                      name="botcheck"
                      className="honeypot"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                    />

                    {status === 'error' && (
                      <div className="form-error" role="alert">
                        <AlertCircle size={16} strokeWidth={2} aria-hidden="true" />
                        <p>
                          <strong>We couldn’t send your request.</strong>{' '}
                          {errorMessage} You can also email{' '}
                          <a href="mailto:hello@skynetsolusindo.id">
                            hello@skynetsolusindo.id
                          </a>{' '}
                          or message us on{' '}
                          <a href="https://wa.me/62085124002246">WhatsApp</a>.
                        </p>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="btn btn-lime btn-block form-submit"
                      disabled={status === 'sending'}
                    >
                      {status === 'sending' ? (
                        <>
                          <LoaderCircle
                            className="spin"
                            size={15}
                            strokeWidth={2.4}
                            aria-hidden="true"
                          />
                          Sending request…
                        </>
                      ) : (
                        <>
                          Send request
                          <span className="btn-arrow" aria-hidden="true">
                            <ArrowUpRight size={15} strokeWidth={2.4} />
                          </span>
                        </>
                      )}
                    </button>

                    <p className="form-note">
                      <Check size={12} strokeWidth={2.6} aria-hidden="true" />
                      No obligation. We’ll only use your details to reply to
                      this request.
                    </p>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
