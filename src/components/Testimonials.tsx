import { ArrowUpRight, Quote, Star } from 'lucide-react'
import { Reveal } from './ui'

const featured = {
  quote:
    'Skynet took over a network three vendors had given up on. Six months later, we’ve had zero critical incidents — and our OJK audit was the cleanest it has ever been.',
  name: 'Rizky Pratama',
  role: 'Head of IT Infrastructure',
  company: 'Bank Nusantara',
  initials: 'RP',
  stat: '0 critical incidents · 6 months',
}

const testimonials = [
  {
    quote:
      'They migrated 62 branches over one weekend. Monday morning, nobody noticed. That’s the highest compliment I can give an IT partner.',
    name: 'Dewi Lestari',
    role: 'IT Director',
    company: 'Arta Finance',
    initials: 'DL',
  },
  {
    quote:
      'Our warehouse used to drop scanners every shift. Skynet re-surveyed the floor, rebuilt the Wi-Fi, and we haven’t had a ticket in four months.',
    name: 'Budi Santoso',
    role: 'Operations Lead',
    company: 'KirimCepat',
    initials: 'BS',
  },
]

function Stars() {
  return (
    <div className="stars" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} size={13} fill="currentColor" strokeWidth={0} aria-hidden="true" />
      ))}
    </div>
  )
}

export function Testimonials() {
  return (
    <section
      className="section section-ink testimonials"
      id="reviews"
      aria-labelledby="reviews-title"
    >
      <div className="container">
        <Reveal>
          <div className="section-head split">
            <div>
              <p className="eyebrow">Client reviews</p>
              <h2 id="reviews-title">
                The best compliment: <span className="text-lime">nobody noticed.</span>
              </h2>
            </div>
            <div className="head-side">
              <p className="lead">
                We measure success in quiet Mondays, clean audits, and support
                tickets that never get opened. Here’s how that sounds from the
                other side of the handover.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="testimonial-grid">
          <Reveal className="testimonial-featured-wrap">
            <figure className="testimonial-featured">
              <div className="testimonial-top">
                <Quote size={30} strokeWidth={1.4} aria-hidden="true" />
                <span className="mono-label">Verified client · Banking</span>
              </div>
              <blockquote>{featured.quote}</blockquote>
              <figcaption className="testimonial-person">
                <span className="avatar avatar--lime" aria-hidden="true">
                  {featured.initials}
                </span>
                <span className="person-text">
                  <strong>{featured.name}</strong>
                  <span>
                    {featured.role}, {featured.company}
                  </span>
                </span>
                <span className="featured-stat">{featured.stat}</span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="testimonial-side">
            {testimonials.map((item, index) => (
              <Reveal key={item.name} delay={0.08 + index * 0.06}>
                <figure className="testimonial-card">
                  <Stars />
                  <blockquote>{item.quote}</blockquote>
                  <figcaption className="testimonial-person">
                    <span className="avatar" aria-hidden="true">
                      {item.initials}
                    </span>
                    <span className="person-text">
                      <strong>{item.name}</strong>
                      <span>
                        {item.role}, {item.company}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="testimonial-arrow"
                      size={16}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.15}>
          <div className="rating-row">
            <div className="rating-main">
              <strong>4.9</strong>
              <span className="rating-slash">/ 5</span>
              <Stars />
              <span>Average client rating</span>
            </div>
            <div className="rating-facts">
              <span>
                <strong>38</strong> post-project reviews
              </span>
              <span>
                <strong>98%</strong> of clients renew
              </span>
              <span>
                <strong>12</strong> industries served
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
