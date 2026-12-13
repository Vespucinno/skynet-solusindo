import { Check } from 'lucide-react'
import { Counter } from './ui'

const principles = [
  {
    title: 'Engineered for failure',
    copy: 'Redundant links, tested failover, and no single point of failure — verified in production, not just on a diagram.',
  },
  {
    title: 'Documented like software',
    copy: 'Every port, VLAN, and IP is mapped. Your team inherits a network they can actually operate and audit.',
  },
  {
    title: 'Answered by engineers',
    copy: 'No ticket black holes. A senior engineer owns the issue from first alert to signed-off root cause.',
  },
]

export function Why() {
  return (
    <section className="section section-paper why" id="why" aria-labelledby="why-title">
      <div className="container">
        <div className="why-top">
          <div className="why-heading">
            <p className="eyebrow">The Skynet standard</p>
            <h2 id="why-title">
              Downtime costs more than the network. We build like it.
            </h2>
          </div>

          <div className="why-side">
            <p className="lead">
              One hour offline can cost a retail chain millions and a hospital
              far more than money. That’s why every Skynet deployment is
              over-engineered for failure, documented for your team, and backed
              by engineers who answer at 2 AM.
            </p>

            <div className="principle-list">
              {principles.map((item, index) => (
                <div className="principle" key={item.title}>
                  <span className="principle-index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </div>
                  <span className="principle-check" aria-hidden="true">
                    <Check size={13} strokeWidth={2.4} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="stats-row" aria-label="Skynet Solusindo in numbers">
          <div className="stat">
            <strong>
              <Counter to={12} suffix="+" />
            </strong>
            <span>Years in the field</span>
          </div>
          <div className="stat">
            <strong>
              <Counter to={350} suffix="+" />
            </strong>
            <span>Sites designed &amp; managed</span>
          </div>
          <div className="stat">
            <strong>
              <Counter to={99.99} decimals={2} suffix="%" />
            </strong>
            <span>Delivered uptime</span>
          </div>
          <div className="stat">
            <strong>
              <Counter to={14} suffix=" min" />
            </strong>
            <span>Average P1 response</span>
          </div>
        </div>
      </div>
    </section>
  )
}
