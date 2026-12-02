import { Link } from 'react-router-dom';
import { FaCheckCircle, FaPhone } from 'react-icons/fa';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { phoneLink } from '../data/cities';
import './Blog.css';

const AccessControlAuditTrailGuidePost = ({ post }) => (
  <>
    <Header />
    <main>
      <article className="article-page">
        <header className="article-header">
          <div className="container article-heading">
            <Link to="/blog" className="article-back">← Security Blog</Link>
            <span className="blog-category">{post.category}</span>
            <h1>{post.title}</h1>
            <p className="article-lead">A mechanical key does not create an automatic door-use record. A properly configured electronic system can associate access requests with individual credentials, doors, and times—but the event log still has limits.</p>
            <div className="article-meta">Published {post.publishedDate} · {post.readingTime} · A Good Locksmith, LLC · NCLL #3119</div>
          </div>
        </header>

        <div className="container article-layout">
          <div className="article-content">
            <img src={post.image} alt={post.imageAlt} className="article-featured-image" decoding="async" />

            <div className="article-callout article-callout-primary">
              <strong>The short answer:</strong> a business can usually see which assigned electronic credential requested access when the lock or access-control system supports audit trails and each person has a unique card, fob, mobile credential, or PIN. A log entry normally identifies the credential and system event—not necessarily the human who held it or proof that someone walked through the door.
            </div>

            <p>Businesses around Lillington, Angier, Bunnlevel, Fuquay-Varina, Coats, Dunn, Erwin, Sanford, Harnett County, and nearby Wake County often want better answers after an after-hours alarm, an unlocked stockroom, a missing item, or an employee departure. A key issue-and-return sheet can show who was assigned a mechanical key, but it cannot automatically show when that key turned a cylinder.</p>

            <p>Mike Galdine's 35 years of locksmith experience support defining the question before buying hardware. “Who has access?” “Which credential was presented?” “Did the controller grant access?” “Did the door open?” and “Who entered?” are related questions, but they require different evidence.</p>

            <h2>What is an access-control audit trail?</h2>
            <p>An access-control audit trail is a chronological record of selected system events. Schlage describes access-control software as recording who requested access to which opening and at what time. Depending on the product and configuration, records may include:</p>

            <ul className="article-checklist">
              <li><FaCheckCircle aria-hidden="true" /> Credential or user identifier</li>
              <li><FaCheckCircle aria-hidden="true" /> Door, lock, reader, or opening name</li>
              <li><FaCheckCircle aria-hidden="true" /> Date and time recorded by the system</li>
              <li><FaCheckCircle aria-hidden="true" /> Access granted or denied</li>
              <li><FaCheckCircle aria-hidden="true" /> Reason for denial, if the system records one</li>
              <li><FaCheckCircle aria-hidden="true" /> Door forced open, held open, or restored, when compatible sensors are present</li>
              <li><FaCheckCircle aria-hidden="true" /> Administrator changes, downloads, or other software events supported by the platform</li>
            </ul>

            <p>NIST's electronic physical access-control overlay lists access granted, access denied, reasons for denial, and alarms such as door-forced or door-propped events as examples that a system may select for logging. That is a planning framework, not a promise that every keypad or electronic lock records every event.</p>

            <div className="article-callout">
              <strong>Read the event literally:</strong> “credential accepted at 8:03 p.m.” means the system accepted that credential at that reader. It does not, by itself, prove whose hand presented it, how many people passed through, or what happened afterward.
            </div>

            <h2>Why can’t a mechanical key identify who used the door?</h2>
            <p>A conventional cylinder changes position when a compatible key turns, but it does not know the key holder's identity or write a timestamp to a database. Two cut keys operating the same cylinder are mechanically equivalent unless the system uses specialized components designed for another purpose.</p>

            <p>A <Link to="/blog/business-key-control-log-guide-nc">business key-control log</Link> is still valuable. It documents which numbered key was issued, to whom, for which doors, and whether it was returned or reported lost. That establishes custody, not an automated history of each use.</p>

            <h2>What makes electronic records attributable to an employee?</h2>
            <p>Each employee needs a unique credential assigned to that person in the management system. Shared cards, shared fobs, group PINs, borrowed credentials, and doors left unlocked weaken attribution. A report can only identify the credential record it knows.</p>

            <p>Use individual names or internal employee identifiers according to company policy. Record the credential's issue date, doors, schedule, status, and return or deactivation. Train employees not to lend credentials or hold controlled doors for unidentified people.</p>

            <p>For time-limited access, see our <Link to="/blog/employee-key-business-hours-access-control-nc">employee business-hours access guide</Link>. It explains why a mechanical key cannot follow a clock while supported electronic credentials may have door assignments, activation dates, expiration dates, and schedules.</p>

            <h2>Does “access granted” prove the door opened?</h2>
            <p>Not always. A credential can be approved even if the person changes their mind, the door is stuck, the latch does not release correctly, or the opening is never used. A system needs compatible door-position monitoring to distinguish selected door states, and the event names must be interpreted according to the product documentation.</p>

            <p>A door-position switch may report that a door opened or remained open, but it generally does not count people or identify everyone who passed. Video, intrusion detection, visitor procedures, and supervision are separate systems and policies. Correlating them requires accurate clocks and authorized access to each record source.</p>

            <h2>Can the system show who left the building?</h2>
            <p>Only if the exit side is designed and configured to collect an appropriate event. Many doors allow free egress through a lever, panic bar, sensor, or request-to-exit device without requiring an outbound credential. In that common arrangement, the system may record a request-to-exit or door-opening event but not identify the person leaving.</p>

            <p>Do not add an exit-side reader or lock function just to create a log without a complete life-safety, fire, accessibility, and code review. Safe egress comes before reporting convenience. Our <Link to="/blog/commercial-panic-hardware-exit-door-safety-nc">panic-hardware safety checklist</Link> explains why exit-door changes require careful planning.</p>

            <h2>What is the difference between offline and networked audit trails?</h2>

            <h3>Offline electronic locks</h3>
            <p>An offline lock may store users and events locally. An authorized administrator may need to visit the opening with the supported device or software to retrieve audits. Schlage's CO-200 documentation, for example, describes storing an audit trail at the lock and retrieving audits at the door.</p>

            <h3>Networked or cloud-managed systems</h3>
            <p>A connected system may send events to a controller, server, or hosted application and make reports available from an authorized workstation or app. Availability, delay, remote access, exports, alerts, and retention depend on the product, licensing, network, configuration, and service status.</p>

            <p>“Cloud” does not automatically mean every event appears instantly or remains forever. Confirm what happens during an internet outage, local power loss, controller outage, battery failure, software subscription change, or communication interruption.</p>

            <h2>What records should a small business plan to keep?</h2>
            <p>Start with a written purpose and the minimum useful record set:</p>

            <ul>
              <li>Unique credential holder and internal identifier</li>
              <li>Credential type and serial or system number</li>
              <li>Authorized doors, schedules, and effective dates</li>
              <li>Issue, return, loss, suspension, and deactivation records</li>
              <li>Selected door events and reasons they are retained</li>
              <li>Administrator accounts and configuration changes</li>
              <li>Clock source, time zone, and daylight-saving-time behavior</li>
              <li>Retention period, export method, backups, and deletion policy</li>
              <li>Who may view, investigate, or disclose the records</li>
            </ul>

            <p>NIST recommends identifying which events a system can log, selecting the events needed for the organization's purpose, documenting why they are adequate, and reviewing that selection. Small businesses can use the same principle without pretending every door needs a high-complexity system.</p>

            <h2>How often should audit logs be reviewed?</h2>
            <p>A log that is never reviewed provides little operational value. Define routine reviews for credential status, denied attempts, unusual after-hours events, doors held open, and inactive users. Also define event-driven reviews after a lost credential, alarm, staffing change, suspected incident, or maintenance problem.</p>

            <p>Review frequency should reflect the business, door, information sensitivity, hours, staffing, and risk. NIST guidance calls for physical access logs to be reviewed at an organization-defined frequency and when defined events or potential indicators occur.</p>

            <h2>What can make an audit trail misleading?</h2>
            <ul>
              <li><strong>Shared credentials:</strong> the report identifies the shared card or PIN, not an individual.</li>
              <li><strong>Incorrect clocks:</strong> events from doors, cameras, alarms, and servers may not align.</li>
              <li><strong>Poor door naming:</strong> “Door 3” may be confused with another opening during an investigation.</li>
              <li><strong>Missing sensors:</strong> access granted may be available without a door-open or door-held event.</li>
              <li><strong>Offline retrieval gaps:</strong> local events may not reach software until someone downloads them.</li>
              <li><strong>Short retention:</strong> older events may be overwritten before anyone knows they are needed.</li>
              <li><strong>Unreviewed administrator access:</strong> configuration changes can alter users, schedules, or reports.</li>
              <li><strong>Tailgating:</strong> one accepted credential may allow more than one person through.</li>
            </ul>

            <h2>What should you ask before choosing a system?</h2>
            <ol>
              <li>Which exact events does each proposed lock, reader, and controller record?</li>
              <li>Does each user receive an individual credential or PIN?</li>
              <li>Is the audit stored at the lock, on a local server, or in a hosted service?</li>
              <li>How are offline events retrieved and how quickly are connected events displayed?</li>
              <li>Are door-position and request-to-exit sensors included?</li>
              <li>How many events are retained, and what happens when storage fills?</li>
              <li>Can authorized staff export reports in a usable format?</li>
              <li>Who controls administrator accounts, backups, and software licensing?</li>
              <li>How will credentials be deactivated when employees leave?</li>
              <li>Who is responsible for privacy, employment, records, cybersecurity, and legal policy?</li>
            </ol>

            <p>Our <Link to="/blog/rekey-business-locks-after-employee-leaves-nc">employee offboarding guide</Link> covers physical keys and electronic credentials together. A working offboarding process matters more than a feature list.</p>

            <h2>Access-control planning near Lillington</h2>
            <p>A Good Locksmith can discuss supported door-lock and access-hardware questions and help identify the opening, lock function, credential goals, and mechanical conditions that affect a project. Network design, servers, cybersecurity, cameras, HR policy, privacy, record retention, software licensing, fire alarms, electrical work, and code approval may require the system provider or other qualified professionals.</p>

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
              <li><a href="https://nvlpubs.nist.gov/nistpubs/SpecialPublications/800-171r3/NIST.SP.800-171r3.html" target="_blank" rel="noreferrer">NIST SP 800-171 Rev. 3—Monitoring and Controlling Physical Access</a></li>
              <li><a href="https://csrc.nist.gov/CSRC/media/Projects/risk-management/documents/overlayRepo/Electronic%20Physical%20Access%20Control%20Systems/ePACS%20Overlay_v1_SP800-53rev5-April2021.pdf" target="_blank" rel="noreferrer">NIST—Electronic Physical Access Control Systems Overlay</a></li>
              <li><a href="https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-82r3.pdf" target="_blank" rel="noreferrer">NIST SP 800-82 Rev. 3—Physical Access Control Systems</a></li>
              <li><a href="https://commercial.schlage.com/en/resources/training-education/schlage-101/electronic-locks.html" target="_blank" rel="noreferrer">Schlage 101—Electronic Locks and Audit Trails</a></li>
              <li><a href="https://commercial.schlage.com/en/resources/training-education/schlage-101/software.html" target="_blank" rel="noreferrer">Schlage 101—Access Control Software</a></li>
            </ul>

            <section className="article-cta">
              <span>Log the right events—and understand what they actually mean.</span>
              <h2>Planning business door access and credentials?</h2>
              <p>Call A Good Locksmith with the address, door photos, existing hardware, number of users, schedule needs, reporting questions, and the systems being considered.</p>
              <a className="btn btn-primary" href={phoneLink}><FaPhone aria-hidden="true" /> Call (984) 480-5397</a>
              <p className="license-line">A Good Locksmith, LLC · NCLL #3119</p>
            </section>

            <p className="article-disclaimer">Sources reviewed December 2, 2026. This article provides general lock, credential, and audit-trail planning information, not legal, employment, privacy, cybersecurity, fire-alarm, electrical, or project-specific code advice. Capabilities vary by the exact hardware, software, sensors, licensing, and configuration.</p>
          </div>

          <aside className="article-sidebar">
            <div className="sidebar-card">
              <h2>Mechanical key</h2>
              <p>A key log shows custody, but an ordinary cylinder does not automatically record when the key was used.</p>
            </div>
            <div className="sidebar-card">
              <h2>Electronic credential</h2>
              <p>Unique credentials can create attributable requests when the system and reporting are configured correctly.</p>
            </div>
            <div className="sidebar-card">
              <h2>Know the limit</h2>
              <p>An accepted credential is not automatic proof of identity, passage, or what happened inside.</p>
              <a className="btn btn-primary" href={phoneLink}><FaPhone aria-hidden="true" /> Call Now</a>
            </div>
          </aside>
        </div>
      </article>
    </main>
    <Footer />
  </>
);

export default AccessControlAuditTrailGuidePost;
