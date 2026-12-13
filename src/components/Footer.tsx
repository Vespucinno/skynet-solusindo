import { ArrowUp, ArrowUpRight, MessageCircle, Phone } from 'lucide-react'
import { Brand } from './ui'

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S.02 4.88.02 3.5 1.13 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4v15h-4V8zm7.5 0h3.8v2.05h.05c.53-1 1.83-2.05 3.77-2.05C19.6 8 22 10.1 22 14.1V23h-4v-7.9c0-1.9-.68-3.2-2.38-3.2-1.3 0-2.07.87-2.41 1.71-.12.3-.15.72-.15 1.14V23H8V8z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <rect x="2.8" y="2.8" width="18.4" height="18.4" rx="5" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  )
}

const columns = [
  {
    title: 'Services',
    links: [
      { label: 'Network design', href: '#services' },
      { label: 'Managed operations', href: '#services' },
      { label: 'Cybersecurity', href: '#services' },
      { label: 'SD-WAN & connectivity', href: '#services' },
      { label: 'Cloud & data center', href: '#services' },
      { label: 'Field support', href: '#services' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Our work', href: '#work' },
      { label: 'How we work', href: '#process' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Client reviews', href: '#reviews' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Contact', href: '#contact' },
    ],
  },
]

const certifications = [
  'Cisco Select Partner',
  'Fortinet Partner',
  'MikroTik Certified',
  'Ubiquiti Enterprise',
]

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#top" aria-label="Skynet Solusindo — back to top">
              <Brand />
            </a>
            <p>
              Enterprise network engineering, managed operations, and security
              for organizations that can’t afford to go offline. Built in
              Jakarta, operating nationwide.
            </p>
            <div className="footer-socials">
              <a
                href="https://www.linkedin.com"
                aria-label="Skynet Solusindo on LinkedIn"
                target="_blank"
                rel="noreferrer"
              >
                <LinkedinIcon />
              </a>
              <a
                href="https://www.instagram.com"
                aria-label="Skynet Solusindo on Instagram"
                target="_blank"
                rel="noreferrer"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://wa.me/62085124002246"
                aria-label="Skynet Solusindo on WhatsApp"
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={16} strokeWidth={1.8} />
              </a>
            </div>
          </div>

          {columns.map((column) => (
            <div className="footer-col" key={column.title}>
              <h4>{column.title}</h4>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="footer-col footer-col--contact">
            <h4>Get in touch</h4>
            <ul>
              <li>
                <a href="mailto:hello@skynetsolusindo.id">
                  hello@skynetsolusindo.id
                  <ArrowUpRight size={12} strokeWidth={2} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href="https://wa.me/62085124002246">
                  <Phone size={12} strokeWidth={2} aria-hidden="true" />
                  +62 851-2400-2246
                </a>
              </li>
              <li>
                <span>
                  Menara Kuningan, 18th Floor
                  <br />
                  Jl. HR Rasuna Said, Jakarta 12940
                </span>
              </li>
              <li>
                <span className="footer-noc">
                  <i aria-hidden="true" />
                  NOC online · 24/7/365
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-certs">
          <span className="mono-label">Certified &amp; partnered</span>
          <div>
            {certifications.map((cert) => (
              <span key={cert}>{cert}</span>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 PT Skynet Solusindo. All rights reserved.</p>
          <div className="footer-legal">
            <span>Jakarta · Surabaya · Bali</span>
            <a href="#top">Privacy</a>
            <a href="#top">Terms</a>
          </div>
          <a className="back-top" href="#top" aria-label="Back to top">
            <ArrowUp size={15} strokeWidth={2.2} />
          </a>
        </div>
      </div>

      <div className="footer-wordmark" aria-hidden="true">
        SKYNET
      </div>
    </footer>
  )
}
