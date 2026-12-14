import { Link } from 'react-router-dom';
import { FaCheckCircle, FaPhone } from 'react-icons/fa';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { phoneLink } from '../data/cities';
import './Blog.css';

const TemporaryGuestSmartLockCodeGuidePost = ({ post }) => (
  <>
    <Header />
    <main>
      <article className="article-page">
        <header className="article-header">
          <div className="container article-heading">
            <Link to="/blog" className="article-back">← Security Blog</Link>
            <span className="blog-category">{post.category}</span>
            <h1>{post.title}</h1>
            <p className="article-lead">A separate, time-limited guest code can be more controlled than sharing the household code or hiding a key—but only when the exact lock supports the access schedule you need and the code is configured, tested, and removed correctly.</p>
            <div className="article-meta">Published {post.publishedDate} · {post.readingTime} · A Good Locksmith, LLC · NCLL #3119</div>
          </div>
        </header>

        <div className="container article-layout">
          <div className="article-content">
            <img src={post.image} alt={post.imageAlt} className="article-featured-image" decoding="async" />

            <div className="article-callout article-callout-primary">
              <strong>The short answer:</strong> give an authorized holiday guest, house sitter, pet sitter, or cleaner a unique guest credential—not the programming code, administrator account, or permanent family code. Choose temporary, recurring, or one-time access only after confirming how that function behaves on the exact lock and app.
            </div>

            <p>December travel and visiting family can make access planning especially important around Lillington, Angier, Bunnlevel, Fuquay-Varina, Coats, Dunn, Erwin, Sanford, Harnett County, and nearby Wake County. A smart lock can reduce the need to pass around a physical key, but “temporary code” is not one universal feature.</p>

            <p>Mike Galdine’s 35 years of locksmith experience support planning from the opening outward: the door must close and latch correctly, the lock must fit and operate reliably, the battery and backup method must be understood, and each visitor should receive only the access needed. An app feature cannot compensate for a binding door, weak batteries, incorrect installation, or an unsafe exit arrangement.</p>

            <h2>What kinds of guest access can a smart lock provide?</h2>
            <p>Manufacturers use similar terms for features that can behave differently. Schlage describes always-on, recurring, and temporary access schedules in its Home app. Kwikset describes permanent, scheduled, and limited-use options across supported products. Apple says a Home app user may be able to create a guest access code, but also warns that not all Home-compatible locks support access codes.</p>

            <ul className="article-checklist">
              <li><FaCheckCircle aria-hidden="true" /> <strong>Permanent user code:</strong> works until someone manually disables or deletes it. This is usually broader access than a short visit requires.</li>
              <li><FaCheckCircle aria-hidden="true" /> <strong>Scheduled temporary code:</strong> works only during a chosen date-and-time window, if that exact model and app support scheduling.</li>
              <li><FaCheckCircle aria-hidden="true" /> <strong>Recurring code:</strong> works during repeating windows, such as a cleaner’s regular weekday visit.</li>
              <li><FaCheckCircle aria-hidden="true" /> <strong>One-time code:</strong> is intended for a single use on supported locks. Confirm whether it expires after one successful entry, after a time limit, or under another product-specific rule.</li>
              <li><FaCheckCircle aria-hidden="true" /> <strong>App or virtual-key invitation:</strong> may give a guest mobile access rather than a keypad code and can require an account, compatible phone, internet connection, hub, or owner approval.</li>
            </ul>

            <p>Read the current instructions for the model number—not merely the brand name. Two locks from the same manufacturer can have different scheduling, remote-management, hub, subscription, and connectivity requirements. Our <Link to="/blog/do-smart-locks-require-subscription-nc">smart-lock subscription guide</Link> explains why features should be verified before purchase or installation.</p>

            <h2>Should every guest receive a different code?</h2>
            <p>When the lock has enough user-code capacity, a different named code for each guest or role is easier to revoke than one shared household code. It also avoids changing the family’s normal code after every visit. Use an ordinary user or guest credential. Never send the lock’s programming code, master code, account password, administrator invitation, recovery information, or a screenshot containing those details.</p>

            <p>A named credential can make an activity record more understandable, but it does not prove who physically used the code. A recipient can share it, a phone can change hands, and another person may enter with the authorized user. Treat logs as operational records, not identity verification or a complete security guarantee. See our <Link to="/blog/access-control-audit-trail-employee-door-nc">access-control audit-trail guide</Link> for that important limitation.</p>

            <h2>How should you configure a temporary guest code?</h2>
            <ol>
              <li><strong>Confirm the exact feature.</strong> Check the model number, current app, firmware, connection method, and manufacturer instructions. Do not assume “smart lock” means scheduled or one-time codes.</li>
              <li><strong>Create a separate guest credential.</strong> Give it a recognizable name such as “Holiday guest” or “Pet sitter” instead of changing or exposing the household code.</li>
              <li><strong>Choose the narrowest practical window.</strong> Include reasonable arrival and departure margins, and verify the app’s date, time, time zone, and recurring-day settings.</li>
              <li><strong>Test before the guest arrives.</strong> With the door open, controlled, and an alternate authorized entry available, confirm that the new code operates the intended lock and does not affect inside egress.</li>
              <li><strong>Test the inactive condition.</strong> If practical under the manufacturer’s instructions, confirm what happens outside the allowed window or after the limited use. Avoid testing in a way that could lock everyone out.</li>
              <li><strong>Send only what the guest needs.</strong> State which door to use, when access begins and ends, how to lock the door on departure, and whom to call if the credential fails.</li>
              <li><strong>Review and remove access.</strong> After the visit, confirm that the code or invitation expired. Delete it manually when expiration is uncertain or continued access is unnecessary.</li>
            </ol>

            <p>If a code has been broadly shared or an old user may still know it, use the separate <Link to="/blog/when-to-change-keypad-lock-code-nc">keypad-code review and change guide</Link>. Removing one guest code is different from changing the programming credential or every household user code.</p>

            <h2>What should you test on the physical door?</h2>
            <p>Electronic access works only if the mechanical opening works. Test from both sides while the door is open, then verify normal closing and locking without pushing, pulling, lifting, or leaning on the door. The latch should enter its strike and a deadbolt should extend fully without the motor fighting frame pressure.</p>

            <ul>
              <li>Confirm the keypad, thumbturn, key override, and app functions that the household actually relies on.</li>
              <li>Check the app’s battery indication and follow the manufacturer’s battery guidance; do not wait for a traveler to discover a low-battery condition.</li>
              <li>Know whether remote changes require Wi-Fi, Bluetooth range, a hub, or another device in the home.</li>
              <li>Keep required inside release simple and available. Never configure or add hardware that traps an occupant or obstructs prompt exit.</li>
              <li>If the bolt rubs, the motor sounds strained, or operation is inconsistent, correct the fit or alignment instead of relying on repeated electronic attempts.</li>
            </ul>

            <p>Before depending on the lock during travel, review our guides to <Link to="/blog/smart-lock-power-outage-battery-backup-nc">smart locks during a power outage</Link>, <Link to="/blog/smart-lock-batteries-draining-fast-nc">fast smart-lock battery drain</Link>, and <Link to="/blog/will-smart-lock-fit-existing-door-nc">smart-lock fit on an existing door</Link>.</p>

            <h2>What backup access should you arrange?</h2>
            <p>A guest code can fail because of an incorrect schedule, depleted batteries, lost connectivity, an app or account problem, a binding door, or a misunderstood product setting. Keep a lawful backup that matches the property and the people involved. That may be owner access, a controlled mechanical key, an authorized local contact, or a clearly documented service plan.</p>

            <p>Do not hide a key in an obvious outdoor location or leave the only backup inside the locked property. Do not use emergency services as routine access management. Our <Link to="/blog/where-to-keep-spare-house-key-nc">spare-key planning guide</Link> compares safer options.</p>

            <h2>What about tenants, landlords, and short-term guests?</h2>
            <p>Permission and key-control responsibilities still matter. A tenant should not remove, replace, or reconfigure owner-provided hardware without any required approval, and a landlord or manager should preserve required owner access, emergency procedures, and lawful notice practices. Review the lease, property rules, and exact hardware before changing access. The <Link to="/blog/smart-lock-rental-property-north-carolina">North Carolina rental smart-lock guide</Link> covers those planning questions without treating a lock feature as legal advice.</p>

            <h2>When should a locksmith inspect the opening?</h2>
            <p>Arrange an inspection when the lock does not fit the door preparation, the latch or bolt binds, the keypad or mechanical override is inconsistent, the existing hardware is loose or damaged, or the household needs help choosing a supported access method. The goal is a correctly fitted lock, reliable authorized entry, controlled credential management, and safe inside egress—not simply adding another code.</p>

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
              <li><a href="https://www.schlage.com/en/home/smart-locks/schlage-home-app.html" target="_blank" rel="noreferrer">Schlage—Schlage Home App Access Schedules and Codes</a></li>
              <li><a href="https://www.kwikset.com/support/answers/how-do-i-create-share-and-manage-access-codes-in-the-kwikset-app" target="_blank" rel="noreferrer">Kwikset—Create, Share, and Manage Access Codes</a></li>
              <li><a href="https://support.apple.com/guide/iphone/unlock-your-door-with-a-home-key-iph0dc255875/ios" target="_blank" rel="noreferrer">Apple Support—Home Keys and Guest Access Codes</a></li>
              <li><a href="https://www.kwikset.com/products/detail/smartcode-955-commercial-grade-electronic-lever" target="_blank" rel="noreferrer">Kwikset—SmartCode 955 One-Time and Scheduled Codes</a></li>
              <li><a href="https://www3.ncleg.gov/EnactedLegislation/Statutes/HTML/ByChapter/Chapter_74F.html" target="_blank" rel="noreferrer">North Carolina General Assembly—Locksmith Licensing Act</a></li>
            </ul>

            <section className="article-cta">
              <span>PLAN GUEST ACCESS BEFORE THE DOORBELL RINGS.</span>
              <h2>Need help fitting or checking a smart lock for guest access?</h2>
              <p>Call A Good Locksmith with the lock brand and model, photos of both sides and the door edge, and the type of temporary access you need.</p>
              <a className="btn btn-primary" href={phoneLink}><FaPhone aria-hidden="true" /> Call (984) 480-5397</a>
              <p className="license-line">A Good Locksmith, LLC · NCLL #3119</p>
            </section>

            <p className="article-disclaimer">Sources reviewed December 14, 2026. This article provides general smart-lock and guest-access planning information, not product-specific programming instructions, legal advice, an access guarantee, or authorization to change a lock. Features, schedules, connectivity, code behavior, capacity, and backup methods vary by exact model, firmware, app, account role, installation, door condition, and manufacturer instructions.</p>
          </div>

          <aside className="article-sidebar">
            <div className="sidebar-card">
              <h2>Share a guest credential</h2>
              <p>Never give a visitor the programming code, administrator password, or permanent family code.</p>
            </div>
            <div className="sidebar-card">
              <h2>Confirm how it expires</h2>
              <p>Scheduled, recurring, and one-time codes are different—and not every lock supports all three.</p>
            </div>
            <div className="sidebar-card">
              <h2>Test the whole opening</h2>
              <p>Verify the code, battery, door alignment, backup entry, and safe inside release before travel.</p>
              <a className="btn btn-primary" href={phoneLink}><FaPhone aria-hidden="true" /> Call Now</a>
            </div>
          </aside>
        </div>
      </article>
    </main>
    <Footer />
  </>
);

export default TemporaryGuestSmartLockCodeGuidePost;
