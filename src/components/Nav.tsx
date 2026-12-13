import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Brand } from './ui'

const links = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={`nav-wrap${scrolled ? ' is-scrolled' : ''}`}>
      <nav className="nav" aria-label="Primary">
        <a
          href="#top"
          className="nav-brand"
          aria-label="Skynet Solusindo — back to top"
          onClick={close}
        >
          <Brand />
        </a>

        <div className="nav-links">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <a className="nav-phone" href="https://wa.me/62085124002246">
            <Phone size={13} strokeWidth={2} aria-hidden="true" />
            +62 851-2400-2246
          </a>
          <a className="btn btn-lime btn-small nav-quote" href="#contact">
            Get a quote
            <span className="btn-arrow" aria-hidden="true">
              <ArrowUpRight size={13} strokeWidth={2.4} />
            </span>
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-panel"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mobile-links">
              {links.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={close}
                  className="mobile-link"
                >
                  <span>{link.label}</span>
                  <span className="mobile-link-index">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </a>
              ))}
            </div>
            <div className="mobile-cta">
              <a
                href="#contact"
                className="btn btn-lime btn-block"
                onClick={close}
              >
                Get a free network audit
                <span className="btn-arrow" aria-hidden="true">
                  <ArrowUpRight size={14} strokeWidth={2.4} />
                </span>
              </a>
              <a
                href="https://wa.me/62085124002246"
                className="btn btn-outline-light btn-block"
              >
                <Phone size={15} aria-hidden="true" />
                Talk to an engineer
              </a>
            </div>
            <p className="mobile-foot">
              Jakarta · 24/7 NOC · hello@skynetsolusindo.id
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
