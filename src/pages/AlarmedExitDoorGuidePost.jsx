import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { phoneLink } from '../data/cities';
import './Blog.css';

const AlarmedExitDoorGuidePost = ({ post }) => (
  <>
    <Header />
    <main>
      <article className="article-page">
        <header className="article-header">
          <div className="container article-heading">
            <Link to="/blog" className="article-back">← Security Blog</Link>
            <span className="blog-category">{post.category}</span>
            <h1>{post.title}</h1>
            <p className="article-lead">If you want staff to know when a side door is used, start by deciding what the system needs to report—not whether the door should be harder to open.</p>
            <div className="article-meta">Published {post.publishedDate} · {post.readingTime} · A Good Locksmith, LLC · NCLL #3119</div>
          </div>
        </header>
        <div className="container article-layout">
          <div className="article-content">
            <div className="article-callout article-callout-primary">
              <strong>An alarmed exit door can sound an alert without delaying anyone’s exit.</strong> A delayed-egress device does something different: it intentionally holds the door briefly before release under its designed operating conditions. Don’t choose between them based on the sound or appearance of the push bar.
            </div>
            <p>Suppose the manager of an Erwin shop or the staff at a Lillington community building want to know when a rear exit is used during a busy event. “Can we make it beep?” is a different question from “Can we keep the door from opening?” Start with the first question and make clear that the door serves an exit route.</p>

            <h2>What happens when someone pushes an alarmed panic bar?</h2>
            <p>On an alarm-only setup designed for immediate exit, the push bar releases the latch while the alarm alerts staff. <a href="https://www.detex.com/wp-content/uploads/2020/03/Value-Series-EB.pdf#page=1">Detex’s battery-powered exit alarm documentation</a> shows this kind of push bar. Some systems sense the push pad; others can be set up to monitor the door itself. Ask what actually triggers the alert before assuming the system tells you the door opened or stayed ajar.</p>
            <p>Also ask who will hear the alert. An alarm that sounds at the door is not automatically monitored elsewhere. For example, <a href="https://www.detex.com/products/life-safety-security-door-hardware/value-series/exit-alarm-ea/">Detex documents a hardwired option</a> that can signal compatible equipment remotely. If the goal is an event record rather than a sound, see our <Link to="/blog/access-control-audit-trail-employee-door-nc">guide to what access-control logs can actually tell you</Link>.</p>

            <h2>How is delayed egress different?</h2>
            <p><a href="https://www.detex.com/products/life-safety-security-door-hardware/advantex/electrified-options/delayed-egress-ee/">Detex’s delayed-egress documentation</a> describes a device that sounds an alarm while intentionally delaying release. An ordinary exit alarm does not do that. Delayed egress is a specialized arrangement; a product description is not approval to use it on a particular opening.</p>
            <p><a href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.36">OSHA’s workplace exit-route rule</a> addresses opening from inside without keys, tools, or special knowledge and prohibits devices or alarms that could restrict emergency use if they fail. Before considering any change to how people get out, involve the responsible building or fire authority and the appropriate qualified professionals. Don’t add a chain or secondary lock to quiet an alarm or discourage use.</p>

            <h2>What should you check if the door alarms unexpectedly?</h2>
            <p>Mike Galdine’s 35 years of locksmith experience inform a useful starting point: check the door’s mechanical behavior separately from the alert. A door that doesn’t close and latch reliably needs attention even if the alarm seems to work.</p>
            <ul>
              <li>Note which door made the sound, whether anyone used it, whether it fully closed, and what its indicators showed. Don’t assume that a chirp identifies the problem; consult the exact model’s instructions.</li>
              <li>If the door drags, bounces back, or closes without latching, report that separately. Our <Link to="/blog/commercial-door-closer-slams-wont-latch-nc">door-closer troubleshooting guide</Link> covers clues worth recording.</li>
              <li>Have authorized staff coordinate any test under the property’s procedures, especially if another team monitors the alarm. Don’t disconnect it, block the opening, or turn the test into an improvised lock change.</li>
            </ul>
            <p>If a required exit fails to open normally, treat it as an urgent safety concern under the building’s procedures, not as a nuisance alarm. Our <Link to="/blog/commercial-panic-hardware-exit-door-safety-nc">panic-hardware safety checklist</Link> explains what else to watch for.</p>

            <h2>Commercial exit hardware help near Lillington</h2>
            <p>For a door in Lillington, Angier, Bunnlevel, Fuquay-Varina, Coats, Dunn, Erwin, Sanford, Harnett County, or nearby Wake County, tell A Good Locksmith whether you want a local alert, a notification elsewhere, or help with a door that won’t close or release normally. Have the device label and door location ready. Alarm wiring, monitoring, and code-sensitive changes may need separate specialists.</p>
            <section className="article-cta">
              <h2>Have a question about an alarmed panic bar?</h2>
              <p>Call A Good Locksmith to discuss the door’s lock, latch, and panic hardware.</p>
              <a className="btn btn-primary" href={phoneLink}>Call (984) 480-5397</a>
              <p className="license-line">A Good Locksmith, LLC · NCLL #3119</p>
            </section>
          </div>
        </div>
      </article>
    </main>
    <Footer />
  </>
);

export default AlarmedExitDoorGuidePost;
