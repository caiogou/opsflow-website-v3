import type { Metadata } from 'next'
import { CTA, Footer } from '@/components/CTAFooter'
import { Band, Arrow } from '@/components/dark/Band'
import { CALENDLY } from '@/lib/booking'
import { PAGE_META, breadcrumbLd, pageMetadata } from '@/lib/pages_en'

// Leaving SAP APO (15/12/2026). Wording on the maintenance dates approved by the founders on 14/12/2026.
const META = PAGE_META.apo
export const metadata: Metadata = pageMetadata(META)

const WHY = [
  { h: 'The deadline is real', p: 'Mainstream maintenance for SAP APO ends in 2027, with paid extended maintenance to 2030. APO functions do not move to the successor tools on their own.' },
  { h: 'Copying APO one to one is the costly mistake', p: 'The newer planning tools reward a simpler, decision-led process. Rebuilding the old logic in a new tool keeps the old problems at a higher price.' },
  { h: 'Process before configuration', p: 'Most planning programs do not fail on the tool. They fail on the decisions around it: unclear ownership, side spreadsheets and meetings that do not decide.' },
]
const WEEKS = [
  { n: '1', h: 'Discover', when: 'Week 1', p: 'Interviews with your planners and leaders, and a review of your system landscape and data.' },
  { n: '2', h: 'Map', when: 'Week 2', p: 'The target process and the solution split: which APO function goes where, and which ones you can drop.' },
  { n: '3', h: 'Decide', when: 'Week 3', p: 'A roadmap with effort and risks, and a clear go / no-go for your leadership team.' },
]
const GET = [
  { h: 'A map, not a slide', p: 'Every APO function you use today, and whether it lands in IBP, in S/4HANA or in a simpler process.' },
  { h: 'Where the process must change', p: 'The S&OP steps and decision rights that need to change, so the new tool is not a copy of the old one.' },
  { h: 'A decision you can defend', p: 'Roadmap, effort and risks in writing, with a go / no-go you can take to your leadership team.' },
]

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(META)) }} />
      <Band bg="sop"
        crumbs={[{ label: 'Home', href: '/en' }, { label: 'Leaving SAP APO' }]}
        kick="Leaving SAP APO"
        title={<>Know what you run <em>before you budget the migration.</em></>}
        lead="The APO → IBP readiness diagnostic. Three weeks, fixed price, on-site and remote. You get a map of what you run today and a clear decision on what comes next."
        actions={<>
          <a className="btn" href={CALENDLY} target="_blank" rel="noopener">Book a free 45-minute session <Arrow /></a>
          <a className="btn2" href="#weeks">See the three weeks ›</a>
        </>}
        aside={
          <div className="pn" aria-label="The diagnostic at a glance">
            <h4>The diagnostic at a glance</h4>
            <ul className="plist">
              <li><b>1</b><div><strong>Three weeks</strong>Discover, map, decide</div></li>
              <li><b>2</b><div><strong>Fixed price</strong>Agreed before we start</div></li>
              <li><b>3</b><div><strong>On-site and remote</strong>With your planners and leaders</div></li>
              <li><b>4</b><div><strong>Starts with a free session</strong>45 minutes, no commitment</div></li>
            </ul>
          </div>
        }
      />
      <main id="main">
        <section className="wrap sec">
          <div className="kick">Why now</div>
          <h2>The move needs planning now, <em>whichever date you choose.</em></h2>
          <div className="cgrid g3">
            {WHY.map((w, i) => (
              <div key={w.h} className="card"><span className="tag">{String(i + 1).padStart(2, '0')}</span><h3>{w.h}</h3><p>{w.p}</p></div>
            ))}
          </div>
        </section>
        <section className="wrap sec" id="weeks">
          <div className="kick">How it runs</div>
          <h2>Three weeks, <em>three outputs.</em></h2>
          <div className="steps mini">
            {WEEKS.map((w) => (
              <div key={w.n} className="pn"><div className="n">{w.n}</div><h3>{w.h}</h3><p>{w.p}</p><em>{w.when}</em></div>
            ))}
          </div>
        </section>
        <section className="wrap sec">
          <div className="kick">What you get</div>
          <h2>Enough to decide, <em>in writing.</em></h2>
          <div className="cgrid g3">
            {GET.map((g) => (
              <div key={g.h} className="card"><h3>{g.h}</h3><p>{g.p}</p></div>
            ))}
          </div>
          <p className="intro">After the diagnostic, senior members of <a href="/en/network" style={{ color: 'var(--teal)' }}>the OpsFlow network</a> can deliver the program with your team, with one OpsFlow lead accountable for the result.</p>
        </section>
        <CTA lang="en" h2="Start with a free 45-minute session." text="Tell us where you are with APO. You leave with your priorities clear, whether we work together or not." secondary={{ label: 'See how it works', href: '/en/how-we-work' }} />
      </main>
      <Footer lang="en" />
    </>
  )
}
