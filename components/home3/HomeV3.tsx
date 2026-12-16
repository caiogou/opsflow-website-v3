import './home3.css'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/CTAFooter'
import { CALENDLY } from '@/lib/booking'
import { CONTACT_EMAIL } from '@/lib/pages_en'
import { Pill } from './Pill'

// Home v3 (15/12/2026). Structure agreed by the three founders on 14/12/2026: one promise, the APO notice right under it,
// two service groups, one entry path, the network as the way we deliver. Rules kept from lib/pages_en.ts:
// no dashes, no prices, no invented numbers, people or clients. Results below are the partners' past roles (lib/pages_en.ts CASES.own).

const PLANNING = [
  { name: 'Diagnose', what: 'Planning and S&OP diagnostic' },
  { name: 'Design', what: 'S&OP and the monthly cycle' },
  { name: 'Deliver', what: 'Planning program delivery' },
  { name: 'Reinforce', what: 'Senior SAP and supply chain specialists' },
]
const IMPROVE = [
  { name: 'Inventory', what: 'Working capital and service', href: '/en/services/inventory-optimization' },
  { name: 'Distribution', what: 'Network and flow', href: '/en/services/distribution-planning' },
  { name: 'Risk', what: 'Suppliers and exposure', href: '/en/services/supply-chain-risk-management' },
  { name: 'Audit', what: 'Supply Chain Health Check', href: '/en/services/supply-chain-audit' },
]
const VETTING = [
  'Referral or a known track record. No cold applications.',
  'A 60-minute technical interview on real cases.',
  'Two reference checks.',
  'Framework contract signed before any profile goes out.',
  'The first two weeks of each mission reviewed by the OpsFlow lead.',
]
const READS = [
  { tag: 'S&OP', title: 'What Is S&OP? Definition and 5-Step Cycle', href: '/en/insights/what-is-sop' },
  { tag: 'Planning', title: 'Demand Forecasting: Methods and How to Choose', href: '/en/insights/demand-forecasting' },
  { tag: 'Inventory', title: 'Safety Stock: How to Calculate It', href: '/en/insights/safety-stock' },
]
const tile = (img: string) => ({ backgroundImage: `linear-gradient(0deg,rgba(4,16,28,.75),rgba(4,16,28,.1)),url(/img/bg/${img}.webp)` })

export default function HomeV3() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="hv3">
        <section className="hero" data-name="Home">
          <div className="art" aria-hidden="true" />
          <div className="in">
            <Navbar lang="en" />
            <div className="w">
              <div className="txt">
                <div className="eyebrow">Supply chain advisory · Nyon, Switzerland</div>
                <h1 style={{ marginTop: 16 }}>Senior supply chain people, matched to your problem, <em>accountable for the result.</em></h1>
                <p className="lead">Experienced practitioners in S&amp;OP/IBP, supply planning, order management and logistics. One OpsFlow lead answers for the outcome.</p>
                <div className="acts">
                  <a className="b pri" href={CALENDLY} target="_blank" rel="noopener">Book a free 45-minute session <span aria-hidden="true">→</span></a>
                  <a className="b ghost" href="#help">See where we help</a>
                </div>
              </div>
              <div className="proof">
                <div><b>Seniors only</b><span>Practitioners who have run the work</span></div>
                <div><b>One accountable lead</b><span>Scope and deliverables in writing</span></div>
                <div><b>On-site or remote</b><span>Based in Nyon, Switzerland</span></div>
              </div>
            </div>
          </div>
        </section>

        <div className="apo">
          <div className="w">
            <p><b>Leaving SAP APO?</b> Mainstream maintenance for SAP APO ends in 2027, with paid extended maintenance to 2030. Either way, the move needs planning now.</p>
            <a href="/en/leaving-sap-apo">See the APO → IBP diagnostic <span aria-hidden="true">→</span></a>
          </div>
        </div>

        <main id="main">
          <section id="help" data-name="Where we help">
            <div className="w">
              <div className="eyebrow">Where we help</div>
              <h2 style={{ marginTop: 12 }}>Two ways in. Nothing left out.</h2>
              <div className="groups">
                <div className="grp">
                  <div className="pic" style={tile('cases')}><span>Planning &amp; SAP</span></div>
                  <ul>{PLANNING.map((s) => <li key={s.name}><b>{s.name}</b><span>{s.what}</span></li>)}</ul>
                  <a className="more" href="/en/leaving-sap-apo">Start with the APO → IBP diagnostic <span aria-hidden="true">→</span></a>
                </div>
                <div className="grp">
                  <div className="pic" style={tile('solutions')}><span>Supply chain improvement</span></div>
                  <ul>{IMPROVE.map((s) => <li key={s.name}><a href={s.href}>{s.name}</a><span>{s.what}</span></li>)}</ul>
                  <a className="more" href="/en/services">All solutions <span aria-hidden="true">→</span></a>
                </div>
              </div>
            </div>
          </section>

          <section className="how" id="how" data-name="How it works">
            <div className="w">
              <div className="eyebrow">How it works</div>
              <h2 style={{ marginTop: 12 }}>One way to start.</h2>
              <div className="st">
                <div data-n="1"><small>Free · 45 minutes</small><h3>A conversation</h3><p>You leave with your priorities clear, whether we work together or not.</p></div>
                <div data-n="2"><small>Fixed price · 2 weeks</small><h3>Health Check</h3><p>Your top 3 priorities and a 90-day plan. Two to three weeks with the planning and APO scope.</p></div>
                <div data-n="3"><small>Scoped to your needs</small><h3>Delivery</h3><p>Network members work with your team. An OpsFlow lead answers for the result.</p></div>
              </div>
              <div className="brief">
                <p><b>Need one senior person fast?</b> Send a short brief: which role, when, where. We reply with vetted profiles.</p>
                <a className="b line" href="/en/contact">Send a brief</a>
              </div>
              <a className="more-link" href="/en/how-we-work">How we work, step by step <span aria-hidden="true">→</span></a>
            </div>
          </section>

          <section id="apo" data-name="Leaving SAP APO">
            <div className="w">
              <div className="eyebrow">Featured offer</div>
              <h2 style={{ marginTop: 12, maxWidth: '20ch' }}>Know what you run before you budget the migration.</h2>
              <p className="lead">The APO → IBP readiness diagnostic: three weeks, fixed price, on-site and remote.</p>
              <div className="st" style={{ marginTop: 40 }}>
                <div data-n="1"><small>Week 1</small><h3>Discover</h3><p>Interviews, landscape and data review.</p></div>
                <div data-n="2"><small>Week 2</small><h3>Map</h3><p>Target process and solution split.</p></div>
                <div data-n="3"><small>Week 3</small><h3>Decide</h3><p>Roadmap, effort, risks and a go / no-go.</p></div>
              </div>
              <a className="more-link" href="/en/leaving-sap-apo">About the diagnostic <span aria-hidden="true">→</span></a>
            </div>
          </section>

          <section className="net" id="network" data-name="The network">
            <div className="art" aria-hidden="true" />
            <div className="w">
              <div>
                <div className="eyebrow">The network</div>
                <h2 style={{ marginTop: 12 }}>Seniors, run like a firm.</h2>
                <p className="lead">Independent specialists who work under the OpsFlow name and standards. It is how we deliver everything above.</p>
                <div className="acts">
                  <a className="b pri" href="/en/network">About the network</a>
                  <a className="b ghost" href="/en/network#join">Join the network</a>
                </div>
              </div>
              <div>
                <div className="vet-h">How we vet every member</div>
                <ol className="vet">{VETTING.map((v) => <li key={v}>{v}</li>)}</ol>
              </div>
            </div>
          </section>

          <section id="results" data-name="Results">
            <div className="w">
              <div className="eyebrow">Results</div>
              <h2 style={{ marginTop: 12 }}>What our partners have delivered.</h2>
              <p className="lead">Results from our partners' previous roles as senior supply chain professionals, before OpsFlow.</p>
              <div className="res">
                <div><b>About USD 2 million a year</b><p>In savings, from one central report for planning, inventory and supply.</p></div>
                <div><b>6 months to 1</b><p>Supplier lead time, after the supplier process was redesigned.</p></div>
                <div><b>About 20% less</b><p>Slow-moving inventory across a large EMEA inventory base.</p></div>
              </div>
              <p className="note">Anonymized. These results were delivered by our partners in previous roles, not by OpsFlow.</p>
              <a className="more-link" href="/en/case-studies" style={{ marginTop: 18 }}>Read the case studies <span aria-hidden="true">→</span></a>
            </div>
          </section>

          <section className="ins" id="insights" data-name="Insights">
            <div className="w">
              <div className="eyebrow">Insights</div>
              <h2 style={{ marginTop: 12 }}>Short reads for supply chain leaders.</h2>
              <div className="cards">
                {READS.map((r) => (
                  <a key={r.href} className="crd" href={r.href}><i /><div><small>{r.tag}</small><b>{r.title}</b></div></a>
                ))}
              </div>
              <a className="more-link" href="/en/insights">All insights <span aria-hidden="true">→</span></a>
            </div>
          </section>

          <section id="contact" data-name="Contact">
            <div className="w">
              <div className="contact">
                <div>
                  <h2>Tell us where your supply chain hurts.</h2>
                  <p>A free 45-minute conversation, no pitch. Or write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
                </div>
                <a className="b pri" href={CALENDLY} target="_blank" rel="noopener">Book a free session <span aria-hidden="true">→</span></a>
              </div>
            </div>
          </section>
        </main>
        <div className="padbot" aria-hidden="true" />
        <Pill />
      </div>
      <Footer lang="en" />
    </>
  )
}
