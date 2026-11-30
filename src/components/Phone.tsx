import { useEffect, useRef, useState } from 'react'
import { Icon } from '@/components/Site'
import { steps } from '@/lib/steps'

export function Phone({ screen }: { screen: number }) {
  const on = (i: number) => `scr${screen === i ? ' on' : ''}`
  return (
    <div className="phone" aria-hidden="true">
      <div className="screens">
        <div className={on(0)}>
          <div className="scr-head"><div><b>Mason</b><small>Guest bath, Ortiz</small></div><span className="badge b">New bid</span></div>
          <div className="scr-body">
            <div className="bubble-me">Guest bath for Dana Ortiz on Alder St. Demo tub surround, 48 sq ft tile, 36" vanity, reset toilet, about 16 hrs plumbing.</div>
            <div className="bubble-mason"><div className="who"><Icon name="mason" className="" />Mason</div>On it. Using your $95/hr plumbing rate and 8.25% tax.</div>
            <div className="typing"><i /><i /><i /></div>
          </div>
        </div>
        <div className={on(1)}>
          <div className="scr-head"><div><b>Bid B-0217</b><small>Dana Ortiz</small></div><span className="badge plain">Draft</span></div>
          <div className="scr-body">
            <div className="lines">
              <div className="line"><span>Demo &amp; haul-away</span><small>1 job × $850.00</small><span className="amt">$850.00</span></div>
              <div className="line"><span>Tile surround</span><small>48 sq ft × $18.50</small><span className="amt">$888.00</span></div>
              <div className="line"><span>36" vanity install</span><small>1 ea × $1,240.00</small><span className="amt">$1,240.00</span></div>
              <div className="line"><span>Toilet reset</span><small>1 ea × $485.00</small><span className="amt">$485.00</span></div>
              <div className="line"><span>Plumbing rough-in</span><small>16 hr × $95.00</small><span className="amt">$1,520.00</span></div>
            </div>
            <div className="totals">
              <div><span>Subtotal</span><span>$4,983.00</span></div>
              <div><span>Tax 8.25%</span><span>$411.10</span></div>
              <div className="t"><span>Total</span><span>$5,394.10</span></div>
            </div>
            <div className="scr-btn">Send to Dana</div>
          </div>
        </div>
        <div className={on(2)}>
          <div className="scr-head"><div><b>Ridgeline Remodeling</b><small>Bid for Dana Ortiz</small></div><span className="badge g">Accepted</span></div>
          <div className="scr-body">
            <div className="scr-card"><span className="label">Guest bath remodel</span><span className="figure num">$5,394.10</span><span className="muted">Sent Oct 8, accepted Oct 9</span></div>
            <div className="bubble-mason"><div className="who">Dana Ortiz</div>Looks great, see you Monday!</div>
            <div className="scr-btn">Bid accepted</div>
            <div className="scr-btn alt">Request changes</div>
          </div>
        </div>
        <div className={on(3)}>
          <div className="scr-head"><div><b>Change order #1</b><small>Guest bath, Ortiz</small></div><span className="badge plain">2 items</span></div>
          <div className="scr-body">
            <div className="co"><span>Recessed shower niche</span><small>+$320.00</small><span className="badge g">Accepted</span></div>
            <div className="co"><span>Heated floor mat</span><small>+$1,150.00</small><span className="badge r">Declined</span></div>
            <div className="totals" style={{ marginTop: '2cqw' }}>
              <div><span>Original bid</span><span>$5,394.10</span></div>
              <div><span>Niche with tax</span><span>$346.40</span></div>
              <div className="t"><span>New total</span><span>$5,740.50</span></div>
            </div>
          </div>
        </div>
        <div className={on(4)}>
          <div className="scr-head"><div><b>Invoice INV-1042</b><small>Dana Ortiz</small></div><span className="badge g">Paid</span></div>
          <div className="scr-body">
            <div className="scr-card">
              <span className="label">Collected</span>
              <span className="figure num">$5,740.50</span>
              <div className="scr-meter"><span className="g" style={{ width: '100%' }} /></div>
              <span className="muted">Paid in full Oct 24</span>
            </div>
            <div className="totals">
              <div><span>Bid B-0217</span><span>$5,394.10</span></div>
              <div><span>Change order #1</span><span>$346.40</span></div>
              <div className="t"><span>Total</span><span>$5,740.50</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Story() {
  const [active, setActive] = useState(0)
  const stepRefs = useRef<(HTMLLIElement | null)[]>([])

  // The active step is whichever one's top region is closest to a line 45% down the viewport, so a step stays lit until the next one is clearly in view.
  useEffect(() => {
    let ticking = false
    function pick() {
      ticking = false
      const line = innerHeight * 0.45
      let best = 0
      let bestD = Infinity
      stepRefs.current.forEach((el, i) => {
        if (!el) return
        const r = el.getBoundingClientRect()
        const d = Math.abs(r.top + Math.min(r.height, innerHeight * 0.35) / 2 - line)
        if (d < bestD) { bestD = d; best = i }
      })
      setActive(best)
    }
    function onScroll() {
      if (!ticking) { ticking = true; requestAnimationFrame(pick) }
    }
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  function jump(i: number) {
    setActive(i)
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    stepRefs.current[i]?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' })
  }

  return (
    <div className="story">
      <div className="phone-wrap"><Phone screen={active} /></div>
      <ol className="steps">
        {steps.map((s, i) => (
          <li key={s.tag} id={s.id} ref={(el) => { stepRefs.current[i] = el }} className={`step${active === i ? ' is-on' : ''}`}>
            <button className="step-tag" type="button" onClick={() => jump(i)}><b>{i + 1}</b>{s.tag}</button>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            <div className="step-phone"><Phone screen={i} /></div>
          </li>
        ))}
      </ol>
    </div>
  )
}
