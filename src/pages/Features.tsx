import { Icon, SubPage } from '@/components/Site'

export default function Features() {
  return (
    <SubPage label="Features" title="Built for the way crews actually work." lede="Everything between the first walkthrough and the final invoice, in one app that fits in your pocket." location="features_page">
      <section className="block wrap" aria-label="Features">
        <div className="bento">
          <article className="widget w-mason">
            <span className="label w-label"><Icon name="mason" className="" />Mason, your AI estimator</span>
            <h3>Tell it once. It remembers how you work.</h3>
            <p>Mason keeps notes on your pricing and preferences across every conversation. Add standing instructions for your company and every bid follows them.</p>
            <div className="memories">
              {['Plumbing labor is $95/hr, electrical is $110/hr.', 'Add 10% material overage on all tile jobs.', 'Always list demo and haul-away as its own line.'].map((m) => (
                <div key={m} className="memory"><Icon name="memory" />{m}</div>
              ))}
            </div>
            <div className="composer" aria-hidden="true"><span>Ask Mason…</span><b><Icon name="arrowUp" /></b></div>
          </article>
          <article className="widget w-photo">
            <img src="/images/bathroom.jpg" width={1000} height={668} alt="Renovated bathroom with a tiled walk-in shower" loading="lazy" />
            <div className="body">
              <span className="label">Customer portal</span>
              <h3>A professional look on every job.</h3>
              <p>Bids, change orders, and invoices arrive with your logo, license number, and payment terms.</p>
            </div>
          </article>
          <article className="widget w-3">
            <span className="label">Reuse past work</span>
            <h3>Start from your last bathroom.</h3>
            <div className="rows">
              <div><span>Tile surround <small>48 sq ft</small></span><span>$888.00</span></div>
              <div><span>36" vanity install <small>1 ea</small></span><span>$1,240.00</span></div>
              <div><span>Plumbing rough-in <small>16 hr</small></span><span>$1,520.00</span></div>
            </div>
            <p>Copy line items from a past project and adjust quantities instead of rebuilding them.</p>
          </article>
          <article className="widget w-2">
            <span className="label">Job photos</span>
            <h3>Photos in the order you took them.</h3>
            <div className="thumbs">
              <figure><img src="/images/interior.jpg" alt="Living room during renovation" loading="lazy" /><figcaption>Oct 9</figcaption></figure>
              <figure><img src="/images/bathroom.jpg" alt="Bathroom tile work" loading="lazy" /><figcaption>Oct 13</figcaption></figure>
              <figure><img src="/images/kitchen.jpg" alt="Finished kitchen" loading="lazy" /><figcaption>Oct 20</figcaption></figure>
            </div>
            <p>Every upload lands on the project timeline by the date it was shot.</p>
          </article>
          <article className="widget w-2">
            <span className="label w-label">Schedule <span className="soon">Soon</span></span>
            <h3>See every job and due date.</h3>
            <div className="today">
              <div className="date-tile"><small>Thu</small><strong>16</strong></div>
              <ul className="stops">
                <li><span>8:00 AM Ortiz tile</span><span className="badge b">Work</span></li>
                <li><span>Invoice INV-1043</span><span className="badge a">Due</span></li>
              </ul>
            </div>
            <p>A calendar of work windows and payment due dates, plus a to-do list of what needs you next.</p>
          </article>
          <article className="widget w-2">
            <span className="label">Your crew</span>
            <h3>Bring the team in.</h3>
            <div className="avatars"><span className="avatar b">JR</span><span className="avatar g">MK</span><span className="avatar a">TS</span></div>
            <p>Invite teammates by email and share one customer list across every project.</p>
          </article>
        </div>
      </section>
    </SubPage>
  )
}
