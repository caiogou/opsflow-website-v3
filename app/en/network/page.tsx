import type { Metadata } from 'next'
import { CTA, Footer } from '@/components/CTAFooter'
import { Band, Arrow } from '@/components/dark/Band'
import { CALENDLY } from '@/lib/booking'
import { PAGE_META, breadcrumbLd, pageMetadata, CONTACT_EMAIL } from '@/lib/pages_en'

// The network (15/12/2026). Vetting steps as approved for publication by the founders on 14/12/2026.
// No list of skills or members yet: only skills covered by a confirmed member are published.
const META = PAGE_META.network
export const metadata: Metadata = pageMetadata(META)

const HOW = [
  { h: 'Under the OpsFlow name', p: 'Independent senior specialists who work to OpsFlow standards, on-site or remote.' },
  { h: 'One accountable lead', p: 'Every engagement has one OpsFlow lead, with scope and deliverables in writing.' },
  { h: 'Senior review', p: 'The OpsFlow lead reviews the first two weeks of each mission and stays involved after that.' },
  { h: 'Confidential', p: 'We work under a non-disclosure agreement, and your data stays in your systems.' },
]
const VETTING = [
  { h: 'Known track record', p: 'Referral or a known track record. No cold applications.' },
  { h: 'Technical interview', p: 'A 60-minute technical interview on real cases.' },
  { h: 'References', p: 'Two reference checks.' },
  { h: 'Framework contract', p: 'Signed before any profile goes out.' },
  { h: 'Mission review', p: 'The first two weeks of each mission are reviewed by the OpsFlow lead.' },
]

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(META)) }} />
      <Band bg="who"
        crumbs={[{ label: 'Home', href: '/en' }, { label: 'The network' }]}
        kick="The network"
        title={<>Seniors, <em>run like a firm.</em></>}
        lead="A network of senior supply chain and SAP specialists. They work under the OpsFlow name and standards, and one OpsFlow lead is accountable for the result."
        actions={<>
          <a className="btn" href={CALENDLY} target="_blank" rel="noopener">Book a free 45-minute session <Arrow /></a>
          <a className="btn2" href="#vetting">How we vet every member ›</a>
        </>}
        aside={
          <div className="pn" aria-label="What OpsFlow is not">
            <h4>What we are not</h4>
            <ul className="plist">
              <li><b>1</b><div><strong>Not a recruitment agency</strong>We answer for the delivery</div></li>
              <li><b>2</b><div><strong>Not a freelance marketplace</strong>Every member is vetted by practitioners</div></li>
              <li><b>3</b><div><strong>Not a large consultancy</strong>No juniors on delivery</div></li>
            </ul>
          </div>
        }
      />
      <main id="main">
        <section className="wrap sec">
          <div className="kick">How it works for you</div>
          <h2>The network is how we deliver, <em>not a separate service.</em></h2>
          <div className="cgrid g4">
            {HOW.map((a, i) => (
              <div key={a.h} className="card"><span className="tag">{String(i + 1).padStart(2, '0')}</span><h3>{a.h}</h3><p>{a.p}</p></div>
            ))}
          </div>
        </section>
        <section className="wrap sec" id="vetting">
          <div className="kick">Vetting</div>
          <h2>How we vet <em>every member.</em></h2>
          <div className="cgrid g3">
            {VETTING.map((v, i) => (
              <div key={v.h} className="card"><span className="tag">Step {i + 1}</span><h3>{v.h}</h3><p>{v.p}</p></div>
            ))}
          </div>
        </section>
        <section className="wrap sec" id="brief">
          <div className="kick">Need one senior person fast?</div>
          <h2>Send a short brief: <em>which role, when, where.</em></h2>
          <p className="intro">We reply with vetted profiles. The engagement runs under an OpsFlow statement of work, with an OpsFlow lead behind it.</p>
          <div className="btns" style={{ marginTop: 22 }}><a className="btn" href="/en/contact">Send a brief <Arrow /></a></div>
        </section>
        <section className="wrap sec" id="join">
          <div className="split">
            <div>
              <div className="kick">For specialists</div>
              <h2>Join <em>the network.</em></h2>
              <p style={{ marginTop: 14 }}>Are you a senior supply chain or SAP planning specialist? Tell us what you do and where you have done it. We come back to you about the next steps.</p>
              <p><a href={`mailto:${CONTACT_EMAIL}?subject=Join%20the%20network`} style={{ color: 'var(--teal)' }}>{CONTACT_EMAIL}</a></p>
            </div>
            <div id="partners">
              <div className="kick">For agencies and delivery partners</div>
              <h2>Partner <em>with us.</em></h2>
              <p style={{ marginTop: 14 }}>If you place or deliver supply chain and SAP work and want to combine forces on an engagement, write to us.</p>
              <p><a href={`mailto:${CONTACT_EMAIL}?subject=Partnership`} style={{ color: 'var(--teal)' }}>{CONTACT_EMAIL}</a></p>
            </div>
          </div>
        </section>
        <CTA lang="en" secondary={{ label: 'See where we help', href: '/en/services' }} />
      </main>
      <Footer lang="en" />
    </>
  )
}
