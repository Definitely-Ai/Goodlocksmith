import { Link } from 'react-router-dom';
import { FaCheckCircle, FaPhone } from 'react-icons/fa';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { phoneLink } from '../data/cities';
import './Blog.css';

const DeadboltPartwayExtensionGuidePost = ({ post }) => (
  <>
    <Header />
    <main>
      <article className="article-page">
        <header className="article-header">
          <div className="container article-heading">
            <Link to="/blog" className="article-back">← Security Blog</Link>
            <span className="blog-category">{post.category}</span>
            <h1>{post.title}</h1>
            <p className="article-lead">A deadbolt that stops short may be binding inside the door or striking a shallow, narrow, or misplaced pocket in the frame. The open-door test separates those two paths.</p>
            <div className="article-meta">Published {post.publishedDate} · {post.readingTime} · A Good Locksmith, LLC · NCLL #3119</div>
          </div>
        </header>

        <div className="container article-layout">
          <div className="article-content">
            <img src={post.image} alt={post.imageAlt} className="article-featured-image" decoding="async" />

            <div className="article-callout article-callout-primary">
              <strong>The short answer:</strong> test the deadbolt with the door open. If it still stops partway, the lock, bolt, installation, or door preparation needs attention. If it extends fully while open but stops when closed, the strike, bolt pocket, frame alignment, hinges, weatherstripping, or door fit is the stronger suspect.
            </div>

            <p>Homeowners, landlords, and business managers around Lillington, Angier, Bunnlevel, Fuquay-Varina, Coats, Dunn, Erwin, Sanford, Harnett County, and nearby Wake County sometimes notice that a deadbolt appears to lock but the bolt does not complete its normal travel. That symptom should be investigated rather than accepted as “close enough.”</p>

            <p>Mike Galdine’s 35 years of locksmith experience support diagnosing the entire opening in a controlled order. More force can bend a key, damage a smart-lock motor, loosen mounting parts, or leave the door locked with a bolt that will not retract.</p>

            <h2>How far should a deadbolt extend?</h2>
            <p>The correct travel is determined by the exact lock design and manufacturer. Many common residential deadbolts are designed around a 1-inch bolt throw, and their frame preparation must provide enough clear depth for that travel. Schlage’s current door-preparation guidance asks whether the door frame has room for the deadbolt to extend 1 inch, while Falcon’s installation instructions specify a strike opening deep enough for its deadbolt and warn that a shallow hole prevents correct operation.</p>

            <p>Do not estimate the throw by appearance alone or compare unrelated brands. A decorative faceplate can hide how much travel remains. The meaningful question is whether the exact bolt reaches its designed fully extended position smoothly.</p>

            <h2>First compare open-door and closed-door operation</h2>
            <ol>
              <li>Keep the door open so a failed test cannot trap the door locked.</li>
              <li>Use the inside thumbturn to extend and retract the bolt with normal pressure.</li>
              <li>Watch whether the bolt reaches a definite end position and retracts completely.</li>
              <li>Repeat gently with the known-correct key, if the lock has an exterior cylinder.</li>
              <li>Only after open-door operation is reliable, close the door without pushing or lifting it.</li>
              <li>Compare the motion and stopping point with the open-door result.</li>
            </ol>

            <p>Schlage’s deadbolt installation guidance uses this same sequence: test the thumbturn and key with the door open, then close the door and verify smooth operation at the strike. That comparison prevents the frame from hiding a lock problem—and prevents a working lock from being blamed for a frame problem.</p>

            <div className="article-callout">
              <strong>Stop if the bolt will not retract reliably.</strong> Leave the door open and unlocked. Repeatedly closing a door with uncertain bolt travel can turn a planned repair into a lockout.</div>

            <h2>What if the bolt stops partway with the door open?</h2>
            <p>If the frame is not touching the bolt, inspect the lock and installation rather than enlarging the strike. Possible causes include an incorrectly adjusted latch backset, improper bolt orientation, a tailpiece or spindle that is mistimed or interfering, uneven or over-tightened mounting screws, internal wear, debris, damage, incompatible trim, or a bolt installed into incorrect door preparation.</p>

            <p>A recently installed or replaced deadbolt should be checked against the exact manufacturer instructions. Some models require a particular bolt position while the exterior and interior assemblies are joined. Randomly loosening screws or twisting parts can make the condition worse.</p>

            <p>If the key stops but the thumbturn completes the travel, the cylinder or its connection may deserve separate attention. See our <Link to="/blog/deadbolt-works-inside-not-with-key-nc">deadbolt-works-inside-but-not-with-the-key guide</Link>.</p>

            <h2>What if the bolt extends fully only when the door is open?</h2>
            <p>That result points toward the closed opening. The bolt may be rubbing the strike, hitting the frame, entering a pocket that is too shallow, or meeting a pocket that is too short, narrow, or off-center. Schlage’s alignment instructions identify each of those bolt-pocket conditions as a reason a deadbolt cannot extend fully.</p>

            <p>The door itself may also have shifted. Loose or worn hinges, seasonal movement, a warped slab, swelling, a moved frame, added weatherstripping, a settling threshold, or pressure from the latch can change where the bolt meets the strike.</p>

            <p>Do not automatically file the strike larger. Removing too much material can reduce support, expose an incorrect screw path, weaken a narrow frame member, or mask hinge and frame trouble. Our <Link to="/blog/deadbolt-wont-lock-door-alignment-nc">deadbolt alignment guide</Link> explains why the cause should be found before the strike is moved.</p>

            <h2>Could the bolt pocket simply be too shallow?</h2>
            <p>Yes—especially after a lock replacement, a new strike, paint work, or an installation that never provided the full specified depth. Falcon cautions that its deadbolt will not function correctly if the strike hole is too shallow. Kwikset likewise identifies a bolt hole of insufficient depth or an off-center strike as causes of motorized deadbolts failing to extend.</p>

            <p>Depth is only one dimension. The pocket also needs the correct height, width, position, strike shape, and surrounding support for the exact hardware. Before drilling or chiseling, verify that no glass, wiring, concealed fastener, metal reinforcement, narrow jamb, fire-door component, or other obstruction makes the work inappropriate.</p>

            <h2>Why does partial travel matter?</h2>
            <p>A deadbolt is intended to reach its designed locked position. Partial travel can create uncertain engagement, unreliable electronic status, repeated motor strain, or a bolt that binds when the door moves. The fact that a keypad flashes “locked,” an app reports success, or the thumbturn moved does not by itself prove full mechanical engagement.</p>

            <p>Use the physical bolt and the manufacturer’s stated operation as the evidence. Do not test security by kicking, prying, or repeatedly forcing the door.</p>

            <h2>What about a smart deadbolt that stops or reverses?</h2>
            <p>A motorized deadbolt should not be expected to overpower door pressure or strike interference. Depending on the model, binding may cause an error tone, incomplete travel, reversal, false status, or faster battery drain. Kwikset’s support guidance tells owners to check strike alignment, bolt-hole depth, door closure, mounting pressure, and model-specific handing when a supported smart deadbolt jams.</p>

            <p>Test the mechanical bolt according to the manufacturer’s instructions before repeating electronic cycles. Do not begin with a factory reset: resetting codes or app settings does not correct a shallow pocket or misaligned door. Our <Link to="/blog/smart-lock-batteries-draining-fast-nc">smart-lock battery drain guide</Link> covers the relationship between door resistance and battery use.</p>

            <h2>What should you tell the locksmith?</h2>
            <ul className="article-checklist">
              <li><FaCheckCircle aria-hidden="true" /> Whether the door is currently open, closed, locked, or unlocked</li>
              <li><FaCheckCircle aria-hidden="true" /> Whether the bolt extends fully with the door open</li>
              <li><FaCheckCircle aria-hidden="true" /> Whether the key and thumbturn behave differently</li>
              <li><FaCheckCircle aria-hidden="true" /> Whether the door must be pushed, pulled, or lifted to lock</li>
              <li><FaCheckCircle aria-hidden="true" /> Whether the lock was recently installed, rekeyed, painted, or adjusted</li>
              <li><FaCheckCircle aria-hidden="true" /> Any smart-lock error lights, sounds, app messages, or rapid battery use</li>
              <li><FaCheckCircle aria-hidden="true" /> Clear photos of both lock faces, door edge, bolt, strike, hinges, frame, and model markings</li>
              <li><FaCheckCircle aria-hidden="true" /> Ownership or authorization for service</li>
            </ul>

            <h2>When is another trade needed?</h2>
            <p>A locksmith can evaluate the key, cylinder, deadbolt, bolt, strike, installation, common door alignment, and smart-lock compatibility. Significant frame movement, rot, structural settlement, glass work, welding, complete door replacement, or alteration of a labeled fire door may require a carpenter, door company, glazier, metal contractor, or other qualified professional.</p>

            <p>Our <Link to="/blog/locksmith-or-door-repair-company-nc">locksmith-or-door-company guide</Link> can help identify the appropriate starting point.</p>

            <h2>Deadbolt troubleshooting near Lillington</h2>
            <p>A Good Locksmith provides residential and commercial deadbolt evaluation, compatible lock service, rekeying, replacement, strike troubleshooting, and related door-lock work throughout the listed service area.</p>

            <div className="service-area-links">
              <Link to="/Lillington">Lillington</Link><Link to="/Angier">Angier</Link><Link to="/Bunnlevel">Bunnlevel</Link><Link to="/Fuquay-Varina">Fuquay-Varina</Link><Link to="/Coats">Coats</Link><Link to="/Dunn">Dunn</Link><Link to="/Erwin">Erwin</Link><Link to="/Sanford">Sanford</Link><Link to="/Harnett-County">Harnett County</Link><Link to="/Wake-County">Wake County</Link>
            </div>

            <h2>Reliable sources</h2>
            <ul>
              <li><a href="https://www.schlage.com/en/blog/product_updates/how-to-install-a-deadbolt-lock.html" target="_blank" rel="noreferrer">Schlage—Deadbolt Installation and Open-Door Testing</a></li>
              <li><a href="https://www.schlage.com/en/blog/product_updates/install-door-hardware-with-ease-with-this-door-prep-checklist.html" target="_blank" rel="noreferrer">Schlage—Exterior Door Preparation Checklist</a></li>
              <li><a href="https://static-or01.inbenta.com/fc7332911aa38d5387ffdef79e8605c6ecdc727ece31acf5bc8e26dcac5d29e4/Schlage/24352379_Door_and_Jamb_Alignment_WO-a_ENGLISH.pdf" target="_blank" rel="noreferrer">Schlage—Door, Jamb, Strike, and Bolt-Pocket Alignment</a></li>
              <li><a href="https://us.allegion.com/content/dam/allegion-us-2/web-files/falcon/installation-documents/Falcon_D800_Deadbolt_Installation_Instructions_106808.pdf" target="_blank" rel="noreferrer">Allegion/Falcon—Deadbolt and Strike Installation Instructions</a></li>
              <li><a href="https://www.kwikset.com/support/topics/latch-issues" target="_blank" rel="noreferrer">Kwikset—Deadbolt Latch and Smart-Lock Troubleshooting</a></li>
            </ul>

            <section className="article-cta">
              <span>Full bolt travel matters; do not force an uncertain lock.</span>
              <h2>Does your deadbolt extend only partway?</h2>
              <p>Call A Good Locksmith with the open-door test result, photos, model information, address, and service authorization.</p>
              <a className="btn btn-primary" href={phoneLink}><FaPhone aria-hidden="true" /> Call (984) 480-5397</a>
              <p className="license-line">A Good Locksmith, LLC · NCLL #3119</p>
            </section>

            <p className="article-disclaimer">Sources reviewed December 9, 2026. This article provides general deadbolt troubleshooting and lock-service information, not legal, fire, accessibility, emergency-egress, structural, insurance, warranty, or project-specific code advice. The correct diagnosis depends on the exact lock, installation, door, frame, strike, bolt pocket, condition, and authorized use.</p>
          </div>

          <aside className="article-sidebar">
            <div className="sidebar-card"><h2>Test while open</h2><p>Open-door travel separates the lock from the strike and frame.</p></div>
            <div className="sidebar-card"><h2>Do not force it</h2><p>More torque can break a key or trap an unreliable bolt.</p></div>
            <div className="sidebar-card"><h2>Report the stopping point</h2><p>Tell the locksmith whether the symptom changes when the door closes.</p><a className="btn btn-primary" href={phoneLink}><FaPhone aria-hidden="true" /> Call Now</a></div>
          </aside>
        </div>
      </article>
    </main>
    <Footer />
  </>
);

export default DeadboltPartwayExtensionGuidePost;
