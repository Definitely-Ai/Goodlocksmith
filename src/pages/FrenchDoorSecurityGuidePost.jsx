import { Link } from 'react-router-dom';
import { FaCheckCircle, FaPhone } from 'react-icons/fa';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { phoneLink } from '../data/cities';
import './Blog.css';

const FrenchDoorSecurityGuidePost = ({ post }) => (
  <>
    <Header />
    <main>
      <article className="article-page">
        <header className="article-header">
          <div className="container article-heading">
            <Link to="/blog" className="article-back">← Security Blog</Link>
            <span className="blog-category">{post.category}</span>
            <h1>{post.title}</h1>
            <p className="article-lead">A secure pair of exterior doors depends on more than the visible deadbolt. The active leaf, inactive leaf, flush bolts, astragal, strike, frame, and closing sequence must work as one opening.</p>
            <div className="article-meta">Published {post.publishedDate} · {post.readingTime} · A Good Locksmith, LLC · NCLL #3119</div>
          </div>
        </header>

        <div className="container article-layout">
          <div className="article-content">
            <img src={post.image} alt={post.imageAlt} className="article-featured-image" decoding="async" />

            <div className="article-callout article-callout-primary">
              <strong>The short answer:</strong> secure exterior French doors by first identifying which leaf is active. The inactive leaf must anchor reliably at the head and sill, and the active leaf’s lock must engage a stable strike or astragal. A strong deadbolt cannot compensate for loose flush bolts, damaged meeting edges, poor alignment, or a weak frame.
            </div>

            <p>French doors and other paired entry doors are common at patios, sunrooms, front entries, and home offices around Lillington, Angier, Bunnlevel, Fuquay-Varina, Coats, Dunn, Erwin, Sanford, Harnett County, and nearby Wake County. Their wide opening is useful, but the two-leaf design creates more moving parts to inspect than a typical single door.</p>

            <p>Mike Galdine’s 35 years of locksmith experience support evaluating the entire opening before replacing a lock. The best plan depends on the door material, swing, inactive-leaf hardware, existing bores, astragal, glass, frame, threshold, condition, and required inside release.</p>

            <h2>Which French door is active and which is inactive?</h2>
            <p>The <strong>active leaf</strong> is the door normally opened first. It usually carries the operating knob, lever, handleset, deadbolt, or smart lock. The <strong>inactive leaf</strong> normally remains secured until the active leaf is open. It may have a decorative dummy handle and top-and-bottom flush bolts or surface bolts.</p>

            <p>Schlage’s French-door guidance describes exterior pairs with operating hardware on the active side and optional non-turning trim on the inactive side. ASSA ABLOY describes manual flush bolts as hardware used to secure the inactive leaf of a pair of doors. Those roles matter because the active door often locks into hardware carried by the inactive door.</p>

            <h2>Why must the inactive leaf be secured first?</h2>
            <p>On many residential pairs, the inactive leaf forms the anchor for the active leaf’s latch or deadbolt. If the inactive leaf moves, flexes, or is not fully bolted, the active leaf’s lock and strike can move together. The deadbolt may appear locked while the meeting point between the doors remains unstable.</p>

            <p>Check the inactive leaf with the active door open. Operate its upper and lower bolts gently and confirm that they engage their intended receivers at the head and sill. Do not assume the lower bolt is engaged just because the upper control moved. Paint, debris, worn guides, damaged rods, loose screws, a shifted threshold, or door movement can prevent full engagement.</p>

            <div className="article-callout">
              <strong>Never force a stiff flush bolt.</strong> A concealed rod or connector can bend, disconnect, or damage the door edge. If the lever will not complete its normal travel, leave the opening unlocked and arrange an inspection rather than trapping the door closed.
            </div>

            <h2>What does the astragal do?</h2>
            <p>An astragal is the vertical molding or overlapping member at the meeting edge of a pair of doors. Allegion explains that an astragal may help with weather control, light, smoke or fire performance in rated applications, and security at the lock or strike. Its exact placement and function depend on the opening.</p>

            <p>On a residential French-door pair, the astragal may carry the flush-bolt system and the strike for the active leaf. Damage, loose mounting, incorrect overlap, or poor alignment can keep the latch or deadbolt from engaging properly. Do not add screws or cut the astragal until the door manufacturer, material, internal reinforcement, and hardware layout are known.</p>

            <h2>Does a standard deadbolt work on French doors?</h2>
            <p>Often, when the active leaf has standard door preparation and the meeting hardware provides a compatible, stable strike. Schlage notes that mechanical, electronic, and smart deadbolts can be used on appropriately prepared French or double entry doors. That does not mean every lock fits every pair.</p>

            <p>Before choosing hardware, confirm:</p>
            <ul className="article-checklist">
              <li><FaCheckCircle aria-hidden="true" /> Which leaf is active and whether it is correctly handed</li>
              <li><FaCheckCircle aria-hidden="true" /> Door thickness, backset, bore diameter, and edge preparation</li>
              <li><FaCheckCircle aria-hidden="true" /> Whether the strike mounts to an astragal, door edge, or frame component</li>
              <li><FaCheckCircle aria-hidden="true" /> Whether the inactive leaf is anchored at both top and bottom</li>
              <li><FaCheckCircle aria-hidden="true" /> Whether the bolt extends fully without pushing or lifting either door</li>
              <li><FaCheckCircle aria-hidden="true" /> Whether weatherstripping or door movement changes alignment</li>
              <li><FaCheckCircle aria-hidden="true" /> Whether the opening is fire-rated or subject to special egress requirements</li>
            </ul>

            <p>Our <Link to="/blog/will-smart-lock-fit-existing-door-nc">smart-lock fit guide</Link> explains standard measurements, while the <Link to="/blog/what-is-door-lock-backset-measurement-nc">door-lock backset guide</Link> covers a measurement that must match the existing preparation.</p>

            <h2>How should you test French-door security?</h2>
            <ol>
              <li>Keep both leaves open and identify the active and inactive sides.</li>
              <li>Inspect the meeting edges, astragal, hinges, head, sill, and threshold for loose or damaged parts.</li>
              <li>With the active leaf open, gently secure the inactive leaf at the top and bottom.</li>
              <li>Verify that the inactive leaf remains stable without excessive movement.</li>
              <li>Close the active leaf and operate its latch and deadbolt using normal pressure.</li>
              <li>From inside, confirm the required release works without special knowledge or a hidden key.</li>
              <li>Open the doors again and confirm all bolts retract fully before repeated use.</li>
            </ol>

            <p>If the lock works with both doors open but binds when the pair is closed, alignment, astragal position, flush-bolt engagement, weatherstripping, hinge wear, or frame movement may be involved. The same open-versus-closed comparison used in our <Link to="/blog/deadbolt-wont-lock-door-alignment-nc">deadbolt alignment guide</Link> helps separate lock operation from door fit.</p>

            <h2>Should glass French doors use a double-cylinder deadbolt?</h2>
            <p>Glass near a lock sometimes prompts interest in a deadbolt that requires a key on both sides. That choice can create an emergency-egress hazard if occupants cannot unlock the door quickly from inside. It may also conflict with applicable residential, rental, fire, accessibility, or insurance requirements.</p>

            <p>Do not leave an inside key in a double-cylinder deadbolt as a workaround, and do not select one solely because the door contains glass. Review the opening, occupancy, local requirements, emergency plan, and safer alternatives with qualified professionals. Our <Link to="/blog/double-cylinder-deadbolt-egress-safety-nc">double-cylinder deadbolt safety guide</Link> explains the tradeoff in more detail.</p>

            <h2>Can a smart lock secure French doors?</h2>
            <p>A smart deadbolt may operate the active leaf when the door preparation, thickness, backset, bolt path, and inactive-leaf support are compatible. It does not electronically correct a loose inactive leaf or a misaligned strike. A motorized lock that repeatedly pushes against binding hardware may report errors or consume batteries quickly.</p>

            <p>Test the mechanical bolt by hand before depending on automation. If the bolt will not extend and retract smoothly with the pair properly closed, correct the door or hardware condition first.</p>

            <h2>When should you call a locksmith or door professional?</h2>
            <p>A locksmith can evaluate keys, cylinders, deadbolts, smart-lock compatibility, strikes, common flush-bolt operation, rekeying, and the interaction between lock hardware and the paired opening. Door reconstruction, rot repair, major frame correction, glass work, threshold replacement, welding, or work on labeled fire doors may require a door contractor, carpenter, glazier, access-control specialist, or other qualified trade.</p>

            <p>Call before closing the doors if the active deadbolt will extend but does not retract reliably, the inactive leaf cannot be secured, a concealed bolt feels disconnected, or either door must be pushed, lifted, or pulled hard to lock.</p>

            <h2>What should you tell the locksmith?</h2>
            <ul className="article-checklist">
              <li><FaCheckCircle aria-hidden="true" /> Whether the pair is an exterior entrance, patio door, or interior opening</li>
              <li><FaCheckCircle aria-hidden="true" /> Which leaf normally opens first</li>
              <li><FaCheckCircle aria-hidden="true" /> Whether the inactive leaf has top and bottom bolts</li>
              <li><FaCheckCircle aria-hidden="true" /> Whether the deadbolt works with the doors open</li>
              <li><FaCheckCircle aria-hidden="true" /> Whether either leaf must be pushed, lifted, or pulled to lock</li>
              <li><FaCheckCircle aria-hidden="true" /> Door material, thickness, swing, and visible labels or model markings</li>
              <li><FaCheckCircle aria-hidden="true" /> Clear photos of both faces, meeting edges, astragal, head, sill, hinges, lock, and strike</li>
              <li><FaCheckCircle aria-hidden="true" /> Ownership or authorization for service</li>
            </ul>

            <h2>French-door lock service near Lillington</h2>
            <p>A Good Locksmith provides residential lock evaluation, rekeying, compatible lock replacement, deadbolt service, and related door-lock troubleshooting throughout the listed service area. Recommendations are based on the actual opening rather than a one-size-fits-all hardware claim.</p>

            <div className="service-area-links">
              <Link to="/Lillington">Lillington</Link>
              <Link to="/Angier">Angier</Link>
              <Link to="/Bunnlevel">Bunnlevel</Link>
              <Link to="/Fuquay-Varina">Fuquay-Varina</Link>
              <Link to="/Coats">Coats</Link>
              <Link to="/Dunn">Dunn</Link>
              <Link to="/Erwin">Erwin</Link>
              <Link to="/Sanford">Sanford</Link>
              <Link to="/Harnett-County">Harnett County</Link>
              <Link to="/Wake-County">Wake County</Link>
            </div>

            <h2>Reliable sources</h2>
            <ul>
              <li><a href="https://www.schlage.com/en/blog/diy_tips/french-doors-locks.html" target="_blank" rel="noreferrer">Schlage—How to Choose Door Locks for French Doors</a></li>
              <li><a href="https://kc.allegion.com/kb/article/what-is-an-astragal/" target="_blank" rel="noreferrer">Allegion—What Is an Astragal?</a></li>
              <li><a href="https://us.allegion.com/en/resources/resource-library/document-library/ives-documents.html" target="_blank" rel="noreferrer">Allegion/Ives—Flush-Bolt and Double-Door Installation Resources</a></li>
              <li><a href="https://www.assaabloy.com/az/en/solutions/products/door-hardware/ansi-american-door-hardware/auxiliary-hardware" target="_blank" rel="noreferrer">ASSA ABLOY—Manual and Automatic Flush Bolts for Paired Doors</a></li>
            </ul>

            <section className="article-cta">
              <span>Secure both leaves—not only the visible deadbolt.</span>
              <h2>Need help with exterior French-door locks?</h2>
              <p>Call A Good Locksmith with photos, measurements, symptoms, address, and authorization for the property.</p>
              <a className="btn btn-primary" href={phoneLink}><FaPhone aria-hidden="true" /> Call (984) 480-5397</a>
              <p className="license-line">A Good Locksmith, LLC · NCLL #3119</p>
            </section>

            <p className="article-disclaimer">Sources reviewed December 8, 2026. This article provides general residential lock and paired-door security information, not legal, fire, accessibility, emergency-egress, structural, insurance, warranty, or project-specific code advice. The correct solution depends on the exact doors, frame, astragal, glass, hardware, labels, condition, occupancy, and authorized use.</p>
          </div>

          <aside className="article-sidebar">
            <div className="sidebar-card">
              <h2>Find the active leaf</h2>
              <p>The operating lock is normally on the door that opens first.</p>
            </div>
            <div className="sidebar-card">
              <h2>Anchor the inactive leaf</h2>
              <p>Top-and-bottom engagement gives the active lock a stable meeting point.</p>
            </div>
            <div className="sidebar-card">
              <h2>Test the whole pair</h2>
              <p>Check locks, bolts, astragal, alignment, and safe inside release together.</p>
              <a className="btn btn-primary" href={phoneLink}><FaPhone aria-hidden="true" /> Call Now</a>
            </div>
          </aside>
        </div>
      </article>
    </main>
    <Footer />
  </>
);

export default FrenchDoorSecurityGuidePost;
