import { useState } from 'react'
import posthog from 'posthog-js'
import { Link } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { Icon, IconSprite, SiteFooter, SiteHeader } from '@/components/Site'
import { Phone } from '@/components/Phone'
import { steps } from '@/lib/steps'

const trades = ['General remodeling', 'Kitchen & bath', 'Roofing', 'Flooring', 'Painting', 'Electrical', 'Plumbing', 'HVAC', 'Handyman', 'Other']


const whys = [
  ['Minutes, not nights.', 'Stop rebuilding estimates at the kitchen table. Mason drafts the bid while you are still in the driveway.'],
  ['Look like the big guys.', 'Branded bids, change orders and invoices that customers open and approve from their phone.'],
  ['Never eat an extra again.', 'Every change is approved line by line, in writing, before you do the work.'],
]

const tiles = [
  { screen: 0, label: 'Mason, your AI estimator', title: 'Describe the job. Mason writes the bid.', body: 'Tell it what you saw on the walkthrough. Mason prices every line with your rates and your tax.' },
  { screen: 2, label: 'Customer approval', title: 'Approved from their phone.', body: 'Customers accept, decline or ask for changes from one link. No account, no password.' },
  { screen: 3, label: 'Change orders', title: 'Every extra, approved in writing.', body: 'Customers approve or decline each added item on its own, before you do the work.' },
  { screen: 4, label: 'Invoicing', title: 'Invoice the job in one tap.', body: 'The original bid and every approved change, turned into one itemized invoice.' },
]

const featureList = [
  ['Mason remembers', 'Your rates, overage rules and wording, on every bid.'],
  ['Reuse past jobs', 'Start from your last bathroom instead of a blank page.'],
  ['Customer portal', 'Your logo and license number on every document.'],
  ['Job photos', 'Every upload lands on the project timeline.'],
  ['Your crew', 'Invite teammates and share one customer list.'],
  ['Schedule', 'Work windows and payment due dates in one calendar. Coming soon.'],
]

const individualFeatures = ['One user', 'Unlimited jobs & invoices', 'AI estimating (Mason AI)', 'Custom estimation worksheets', 'Digital change orders & client approvals', 'Integrated payments (Stripe)', 'Client portal', 'Walkthrough photos', 'Automatic follow-ups', 'Job document hub']
const teamsFeatures = ['2 or more users', 'Every Individual feature, for everyone', 'Unlimited jobs & invoices', 'AI estimating (Mason AI)', 'Custom estimation worksheets', 'Digital change orders & client approvals', 'Integrated payments', 'Client portal', 'Walkthrough photos', 'Automatic follow-ups']

const faqs = [
  ['What does Onsite cost?', 'Individual is $75/month for one user, or $70/month billed annually. Teams is $65 per user per month, or $60 per user billed annually. Both start with a 14-day free trial, no credit card needed. Each plan includes a monthly usage limit; if you go over it, you pay as you go for the rest of the month.'],
  ['Who is Onsite for?', 'Solo operators and crews of up to about ten people doing home renovation and remodeling, especially anyone still running bids out of spreadsheets, paper, or text threads.'],
  ['Do my customers need to sign up?', 'No. They get an email link that opens your bid. They can accept, decline, or ask for changes without creating an account or a password.'],
  ['Can I run it from my phone?', 'Yes. Onsite is built for the field first. Create bids, answer customers, and send invoices from your phone, then pick up on a laptop at home if you want a bigger screen.'],
  ['Can customers pay online?', 'Online card and bank payments are on the way. Today you can send itemized invoices and mark them paid when you collect.'],
]


type FormState = 'idle' | 'loading' | 'success' | 'error'

function SignupForm() {
  const [state, setState] = useState<FormState>(() =>
    typeof window !== 'undefined' && localStorage.getItem('onsite_waitlist_joined') ? 'success' : 'idle',
  )
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState({ name: '', email: '' })
  const [fields, setFields] = useState({ full_name: '', company_name: '', email: '', phone: '', trade: trades[0] })

  function set(key: keyof typeof fields) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setFields((f) => ({ ...f, [key]: e.target.value }))
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const email = fields.email.trim().toLowerCase()
    const name = fields.full_name.trim()
    const company = fields.company_name.trim()
    const missing = [!name && 'your name', !company && 'your company', !email && 'your email'].filter(Boolean)
    if (missing.length) { setError(`Add ${missing.join(', ')} to request access.`); setState('error'); return }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('That email looks incomplete. Check it and try again.'); setState('error'); return }

    setState('loading')
    setError('')
    posthog.capture('waitlist_submitted', { trade: fields.trade || null, has_phone: !!fields.phone.trim() })

    const { error: dbError } = await supabase.from('waitlist').insert({
      email,
      full_name: name,
      company_name: company,
      phone: fields.phone.trim() || null,
      trade: fields.trade || null,
      referral_source: 'website',
    })

    if (dbError && dbError.code !== '23505') {
      posthog.capture('waitlist_error', { error_code: dbError.code })
      setError('Something went wrong. Try again, or email us at hello@getonsiteai.com.')
      setState('error')
      return
    }
    if (dbError) {
      posthog.capture('waitlist_already_registered')
    } else {
      posthog.identify(email, { name, company, trade: fields.trade || null })
      posthog.capture('waitlist_joined', { trade: fields.trade || null, has_phone: !!fields.phone.trim() })
    }
    localStorage.setItem('onsite_waitlist_joined', '1')
    setSubmitted({ name: name.split(' ')[0], email })
    setState('success')
  }

  if (state === 'success') {
    return (
      <div className="signup">
        <div className="done">
          <span className="badge g">Request received</span>
          <b>You're on the list.</b>
          <p>
            {submitted.email
              ? `Thanks, ${submitted.name}. We'll email your sign-in link to ${submitted.email} as soon as your account is approved.`
              : "We'll email your sign-in link as soon as your account is approved."}{' '}
            Your 14-day free trial starts when you're in.
          </p>
        </div>
      </div>
    )
  }

  return (
    <form className="signup" onSubmit={onSubmit} noValidate>
      <p className="intro">Tell us about your business and we'll set up your account. Your 14-day free trial starts as soon as you're approved, and you don't need a credit card.</p>
      <div className="two">
        <div className="field"><label htmlFor="wl-name">Full name</label><input id="wl-name" autoComplete="name" placeholder="Jane Smith" value={fields.full_name} onChange={set('full_name')} required /></div>
        <div className="field"><label htmlFor="wl-company">Company</label><input id="wl-company" autoComplete="organization" placeholder="Ridgeline Remodeling" value={fields.company_name} onChange={set('company_name')} required /></div>
      </div>
      <div className="field"><label htmlFor="wl-email">Email</label><input id="wl-email" type="email" autoComplete="email" placeholder="jane@ridgelineremodel.com" value={fields.email} onChange={set('email')} required /></div>
      <div className="two">
        <div className="field"><label htmlFor="wl-phone">Phone (optional)</label><input id="wl-phone" type="tel" autoComplete="tel" placeholder="(555) 123-4567" value={fields.phone} onChange={set('phone')} /></div>
        <div className="field"><label htmlFor="wl-trade">Main trade</label>
          <select id="wl-trade" value={fields.trade} onChange={set('trade')}>
            {trades.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>
      {state === 'error' && <p className="err" role="alert">{error}</p>}
      <button className="btn brand" type="submit" disabled={state === 'loading'}>{state === 'loading' ? 'Sending…' : 'Request access'}</button>
      <p className="fine">No credit card needed.</p>
    </form>
  )
}

export default function App() {
  return (
    <>
      <IconSprite />
      <SiteHeader home />
      <main className="gutter">
        <section className="hero wrap" aria-labelledby="hero-h">
          <span className="label">For remodelers and small crews</span>
          <h1 id="hero-h">Win the job before you leave the driveway.</h1>
          <p className="lede">Walk the job, tell Mason what you saw, and send a professional bid from your phone before the next contractor even calls back.</p>
          <div className="hero-ctas">
            <a className="btn brand lg" href="#join" onClick={() => posthog.capture('cta_clicked', { location: 'hero', label: 'start_free' })}>Start free</a>
            <Link className="btn lg" to="/how-it-works">See how it works</Link>
          </div>
          <p className="offer">Free for 14 days. No credit card needed.</p>
          <figure className="hero-media">
            <img src="/images/kitchen.jpg" width={1000} height={667} alt="Finished kitchen remodel with white shaker cabinets, hex tile backsplash and a walnut island" />
            <div className="float mason-card reveal">
              <Icon name="mason" className="" />
              <p><b>Mason</b> drafted 14 line items from your walkthrough notes. Total <b className="num">$48,500.00</b>, ready to send.</p>
            </div>
            <div className="float cash reveal">
              <div className="top"><span className="label">Johnson kitchen</span><span className="badge g">Accepted</span></div>
              <span className="figure sm">$24,250.00</span>
              <div className="meter thin"><span className="g" style={{ width: '50%' }} /><span className="a" style={{ width: '25%' }} /></div>
              <span className="label" style={{ fontSize: 12 }}>Collected of $48,500.00</span>
            </div>
          </figure>
        </section>

        <section className="block wrap" id="why" aria-labelledby="why-h">
          <div className="sec-head center">
            <span className="label">Why Onsite</span>
            <h2 id="why-h">Fast bids win jobs.</h2>
            <p>The contractor who answers first usually gets the work. Onsite makes you that contractor.</p>
          </div>
          <div className="whys">
            {whys.map(([h, p]) => <article key={h} className="why"><h3>{h}</h3><p>{p}</p></article>)}
          </div>
        </section>

        <section className="block wrap" id="how" aria-labelledby="how-h">
          <div className="sec-head center">
            <span className="label">How it works</span>
            <h2 id="how-h">Walkthrough to paid invoice. One app.</h2>
          </div>
          <div className="frows">
            {tiles.map((t) => (
              <article key={t.screen} className="frow">
                <div className="frow-copy">
                  <span className="label">{t.label}</span>
                  <h3>{t.title}</h3>
                  <p>{t.body}</p>
                  <Link className="more" to={{ pathname: '/how-it-works', hash: `#${steps[t.screen].id}` }}>Learn more<Icon name="chevron" /></Link>
                </div>
                <div className="frow-media"><Phone screen={t.screen} /></div>
              </article>
            ))}
          </div>
        </section>

        <section className="block wrap" id="features" aria-labelledby="feat-h">
          <div className="sec-head center">
            <span className="label">Features</span>
            <h2 id="feat-h">Everything else your crew needs.</h2>
          </div>
          <ul className="feature-list">
            {featureList.map(([h, p]) => <li key={h}><b>{h}</b><span>{p}</span></li>)}
          </ul>
          <div className="center-cta"><Link className="more" to="/features">See every feature<Icon name="chevron" /></Link></div>
        </section>

        <section className="block wrap" id="pricing" aria-labelledby="price-h">
          <div className="sec-head center">
            <span className="label">Pricing</span>
            <h2 id="price-h">Costs less than one lost bid.</h2>
            <p>Every feature on every plan. Free for 14 days, no credit card needed.</p>
          </div>
          <div className="plans">
            <article className="plan">
              <span className="plan-name">Individual <small>Single user</small></span>
              <div className="price"><sup>$</sup>75</div>
              <span className="per">per month</span>
              <p className="annual">or $70/month billed annually, save $60/yr</p>
              <ul className="checks">{individualFeatures.map((f) => <li key={f}><Icon name="check" />{f}</li>)}</ul>
              <div className="plan-cta">
                <a className="btn" href="#join" onClick={() => posthog.capture('cta_clicked', { location: 'pricing', label: 'individual' })}>Start free, 14 days</a>
                <small>No card required to start</small>
              </div>
            </article>
            <article className="plan plan-team">
              <span className="plan-name">Teams <span className="best">Best value</span></span>
              <div className="price"><sup>$</sup>65</div>
              <span className="per">per user / per month</span>
              <p className="annual">or $60/user/month billed annually, save $60 per user/yr</p>
              <div className="team-note">
                <p>Everything in Individual, at a lower price per person. The more people on your account, the less each one costs.</p>
                <p><b>2 users $130/mo</b> &nbsp; <b>3 users $195/mo</b></p>
              </div>
              <ul className="checks">{teamsFeatures.map((f) => <li key={f}><Icon name="check" />{f}</li>)}</ul>
              <div className="plan-cta">
                <a className="btn" href="#join" onClick={() => posthog.capture('cta_clicked', { location: 'pricing', label: 'teams' })}>Start free, 14 days</a>
                <small>No card required to start</small>
              </div>
            </article>
          </div>
          <p className="plans-note">Each plan includes a monthly usage limit. If your usage goes above it, as shown in your usage dashboard, you'll be asked to pay as you go for the rest of the month. Limits may change; see our <Link to="/terms">Terms of Service</Link> (Section 7).</p>
        </section>

        <section className="block wrap" id="join" aria-labelledby="join-h">
          <div className="join">
            <div className="join-photo">
              <img src="/images/interior.jpg" alt="Bright, open living space after a renovation" loading="lazy" />
              <div className="caption">
                <h2 id="join-h">Get your evenings back.</h2>
                <ul>
                  <li><Icon name="check" />Full access to Mason and every feature</li>
                  <li><Icon name="check" />Works on any phone, no app store needed</li>
                  <li><Icon name="check" />Talk directly with the team building it</li>
                </ul>
              </div>
            </div>
            <SignupForm />
          </div>
        </section>

        <section className="block wrap faq" id="faq" aria-labelledby="faq-h">
          <div className="sec-head">
            <span className="label">FAQ</span>
            <h2 id="faq-h">Questions from the jobsite.</h2>
          </div>
          <div>
            {faqs.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary>{q}<Icon name="plus" /></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
