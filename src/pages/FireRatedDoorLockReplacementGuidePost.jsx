import { Link } from 'react-router-dom';
import { FaCheckCircle, FaPhone } from 'react-icons/fa';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { phoneLink } from '../data/cities';
import './Blog.css';

const FireRatedDoorLockReplacementGuidePost = ({ post }) => (
  <>
    <Header />
    <main>
      <article className="article-page">
        <header className="article-header">
          <div className="container article-heading">
            <Link to="/blog" className="article-back">← Security Blog</Link>
            <span className="blog-category">{post.category}</span>
            <h1>{post.title}</h1>
            <p className="article-lead">A fire-rated opening is a tested assembly of the door, frame, hardware, glazing, seals, and installation. Replacing its lock is not simply a matter of matching the bore holes or finding a lever that looks similar.</p>
            <div className="article-meta">Published {post.publishedDate} · {post.readingTime} · A Good Locksmith, LLC · NCLL #3119</div>
          </div>
        </header>

        <div className="container article-layout">
          <div className="article-content">
            <img src={post.image} alt={post.imageAlt} className="article-featured-image" decoding="async" />

            <div className="article-callout article-callout-primary">
              <strong>The short answer:</strong> no. A replacement lock or exit device must suit the labeled opening, required door function, existing preparation, manufacturer instructions, and applicable approval while preserving closing, positive latching, and safe egress.
            </div>

            <p>Property owners and managers in Lillington, Angier, Bunnlevel, Fuquay-Varina, Coats, Dunn, Erwin, Sanford, Harnett County, and nearby Wake County may encounter labeled doors in businesses, multifamily buildings, mechanical rooms, corridors, stair enclosures, and some attached-garage openings. A worn lever, failed latch, missing key, or access-control upgrade can make the lock the immediate concern, but the opening must still perform its fire and exit functions after service.</p>

            <p>Mike Galdine’s 35 years of locksmith experience support identifying the door before selecting hardware. The correct question is not only, “Will this lock fit?” It is also, “Is this hardware appropriate for this labeled assembly and occupancy, will the door close and latch correctly, and can occupants still exit as required?”</p>

            <h2>What makes a fire-rated door different?</h2>
            <p>A fire door is one part of an opening protective system. UL Solutions explains that certified fire-door assemblies and their components are tested and installed according to applicable codes, standards, and manufacturer instructions. Hardware categories can include locks, latches, hinges, electric strikes, bolts, closers, holders, and fire-exit hardware.</p>

            <p>That system approach matters because changing the lock can affect the door edge, through-bolts, latch, strike, frame preparation, clearances, closing force, electrical release, and the ability to remain latched. UL also notes that changes to hardware, glazing, frames, seals, or door construction can affect an existing certification and may require review, evaluation, or other approval.</p>

            <h2>How can you recognize a potentially rated opening?</h2>
            <p>Look for a legible label on the hinge edge or top of the door and on the frame. Do not paint over, remove, alter, or copy a label. A visible label is an important starting point, but it does not prove that every later field modification or replacement component is acceptable.</p>

            <ul className="article-checklist">
              <li><FaCheckCircle aria-hidden="true" /> <strong>Door label:</strong> record the manufacturer, listing mark, rating information, model or serial details, and any limitations that remain readable.</li>
              <li><FaCheckCircle aria-hidden="true" /> <strong>Frame label:</strong> photograph the frame marking separately; the door and frame are not automatically the same product.</li>
              <li><FaCheckCircle aria-hidden="true" /> <strong>Existing preparation:</strong> document the lock type, edge plate, strike, through-bolts, door thickness, handing, closer, hinges, seals, and electrical components.</li>
              <li><FaCheckCircle aria-hidden="true" /> <strong>Opening use:</strong> identify whether the door serves a corridor, stair, mechanical area, dwelling separation, garage, public room, or another location.</li>
              <li><FaCheckCircle aria-hidden="true" /> <strong>Exit function:</strong> determine who must leave through the door and how the inside hardware currently releases it.</li>
            </ul>

            <p>Do not assume a heavy steel door is rated, or that a wood door is not. Do not apply a rating based on appearance. If a label is missing, damaged, or inconsistent with field changes, the authority having jurisdiction, door manufacturer, listing organization, or qualified fire-door professional may need to determine the next step.</p>

            <h2>Can a locksmith drill new holes for a different lock?</h2>
            <p>Not as an ordinary fit decision. New holes, enlarged cutouts, moved strikes, surface-mounted hardware, through-bolts, and removed material can affect the assembly and its certification. UL states that fire-door inspections do not themselves certify modifications or added locking hardware that could affect fire performance; its separate field-evaluation process addresses modified or unlabeled assemblies under defined conditions.</p>

            <p>A compatible replacement may fit the existing listed preparation, or a manufacturer’s published instructions may allow a specific field operation. Other changes can require label-service work, engineering review, evaluation, or approval. The person choosing the hardware needs the exact door, frame, existing preparation, listing information, and applicable requirements—not a photograph of the lever alone.</p>

            <p>Never fill, cut, weld, grind, or cover a labeled opening merely to make residential hardware fit. Do not use an oversized wrap plate to conceal an unapproved cutout. Cosmetic coverage does not restore certification or prove correct latching.</p>

            <h2>Why is positive latching so important?</h2>
            <p>NFPA’s fire-door guidance says these doors must remain closed and latched, or be arranged to close automatically during a fire. Its inspection checklist includes an operational test confirming that the door closes completely, the latching hardware secures it in the closed position, and auxiliary hardware does not interfere.</p>

            <p>A latch that touches the strike but does not fully engage is not the same as a securely latched door. Likewise, a door that closes only when pulled, slammed, or lifted needs correction. Possible contributors include the latch, strike, closer, hinges, frame, door position, seals, coordinator on a paired opening, or incompatible hardware.</p>

            <p>Our <Link to="/blog/commercial-door-closer-slams-wont-latch-nc">commercial door-closer guide</Link> explains why a closer problem and a latch problem can produce the same final symptom. If the door was exposed to heat, smoke, water, or firefighting activity, use the separate <Link to="/blog/door-lock-after-house-fire-nc">fire-damaged door and lock guide</Link>; a key that still turns does not establish that the assembly remains dependable.</p>

            <h2>Can you add a deadbolt to a fire-rated exit door?</h2>
            <p>Do not add one based only on available space. A second deadbolt can change the listed preparation, interfere with positive latching, require another releasing action, conflict with panic or fire-exit hardware, or prevent prompt egress. The occupancy and opening determine what locking arrangements are permitted.</p>

            <p>OSHA requires workplace exit-route doors to open from the inside without keys, tools, or special knowledge and says protected openings into exits must use listed or approved self-closing fire doors. The appropriate hardware still depends on the adopted building and fire codes and the authority having jurisdiction.</p>

            <p>See <Link to="/blog/add-deadbolt-business-exit-door-nc">adding a deadbolt to a business exit</Link> for the egress questions that must be answered first. Residential deadbolt advice should not be transferred to a labeled commercial or assembly opening.</p>

            <h2>Is ordinary panic hardware the same as fire-exit hardware?</h2>
            <p>No. UL’s guide distinguishes listed fire-exit hardware intended for swinging fire doors from panic hardware listed only for non-rated exit doors. The devices may look and operate similarly from the occupant side, but their listings and use are not interchangeable.</p>

            <p>If the existing device carries a fire-exit hardware label, do not modify, dog, drill, replace, or combine it with trim as though it were a generic panic bar. Identify the exact manufacturer and series, door construction, trim, cylinder, strike, dogging status, electrical functions, and fire label before service.</p>

            <p>Our <Link to="/blog/commercial-panic-hardware-exit-door-safety-nc">panic-hardware safety checklist</Link> covers the opening as a system, while the <Link to="/blog/panic-bar-dogging-fire-exit-hardware-nc">panic-bar dogging guide</Link> explains why holding a latch retracted can conflict with fire-exit hardware’s required function.</p>

            <h2>What should be checked after lock or hardware service?</h2>
            <p>Testing should follow the product instructions and applicable inspection or approval process. A basic operational handoff can confirm observable performance without claiming that a locksmith’s test replaces a required fire-door inspection.</p>

            <ol>
              <li><strong>Verify the labels remain visible.</strong> No fastener, plate, paint, or trim should obscure required identification.</li>
              <li><strong>Open the door fully and release it.</strong> The closing system should bring it to the frame as intended.</li>
              <li><strong>Confirm full latching.</strong> The latch should engage without pushing, pulling, lifting, or slamming the door.</li>
              <li><strong>Test authorized entry.</strong> Verify the included keys, cylinders, trim, or supported credentials.</li>
              <li><strong>Test inside release.</strong> Confirm the required lever, bar, or approved release opens the door normally.</li>
              <li><strong>Inspect paired-door sequence.</strong> Where a coordinator is present, the leaves must close in the intended order.</li>
              <li><strong>Document the work.</strong> Keep hardware model, listing information, instructions, authorization, service scope, and any required approvals.</li>
            </ol>

            <p>If any part fails, do not wedge the fire door open or tape the latch as a temporary convenience. NFPA specifically warns against blocking or wedging these doors open because that defeats required closing operation.</p>

            <h2>What information should you give the locksmith?</h2>
            <p>Provide the property address, door location and use, clear photographs of both labels, full door and frame, lock edge, inside and outside trim, latch and strike, closer, hinges, and any panic or electrical hardware. Describe the exact symptom and who is authorized to approve work.</p>

            <p>For a replacement request, include the current lock manufacturer, model markings, function, keyway, handing, door thickness, backset or case dimensions, and any known fire-door documentation. Do not remove labels or disassemble the opening to obtain measurements unless the qualified service process calls for it.</p>

            <h2>When should you call A Good Locksmith?</h2>
            <p>Call when a labeled door will not latch, a compatible cylinder needs authorized rekeying, the lock or trim is loose or failing, a key is lost, panic or fire-exit hardware has an operating problem, or a closer and lock are no longer working together correctly.</p>

            <p>A Good Locksmith can inspect the existing locksmith hardware and help identify compatible service options. A fire-rating determination, field certification, code approval, door reconstruction, or manufacturer authorization may require the authority having jurisdiction, door manufacturer, listing organization, or another qualified fire-door professional. The recommendation must follow the exact opening—not a universal hardware swap.</p>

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
              <li><a href="https://www.ul.com/thecodeauthority/knowledge/ul-fire-rated-doors-guide" target="_blank" rel="noreferrer">UL Solutions—Doors, Windows and Related Hardware Application Guide</a></li>
              <li><a href="https://www.ul.com/resources/ul-fire-door-inspection-and-field-evaluation-programs-what-are-differences" target="_blank" rel="noreferrer">UL Solutions—Fire Door Inspection and Field Evaluation Programs</a></li>
              <li><a href="https://www.ul.com/services/fire-door-testing-and-certification-services" target="_blank" rel="noreferrer">UL Solutions—Fire Door Testing and Certification</a></li>
              <li><a href="https://www.nfpa.org/news-blogs-and-articles/blogs/2025/04/11/fire-doors-faqs" target="_blank" rel="noreferrer">NFPA—Fire Doors and NFPA 80 FAQs</a></li>
              <li><a href="https://content.nfpa.org/-/media/project/storefront/catalog/files/code-or-topic-fact-sheets/nfpa_80_inspection_checklist_for_swinging_door.pdf" target="_blank" rel="noreferrer">NFPA—Swinging Fire-Door Inspection Checklist</a></li>
              <li><a href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.36" target="_blank" rel="noreferrer">OSHA—Design and Construction Requirements for Exit Routes</a></li>
              <li><a href="https://www3.ncleg.gov/EnactedLegislation/Statutes/HTML/ByChapter/Chapter_74F.html" target="_blank" rel="noreferrer">North Carolina General Assembly—Locksmith Licensing Act</a></li>
            </ul>

            <section className="article-cta">
              <span>PROTECT THE LISTED OPENING.</span>
              <h2>Need compatible lock or door-hardware service?</h2>
              <p>Call A Good Locksmith with the property address, door location, label photos, installed hardware, exact symptom, and proof of authorization.</p>
              <a className="btn btn-primary" href={phoneLink}><FaPhone aria-hidden="true" /> Call (984) 480-5397</a>
              <p className="license-line">A Good Locksmith, LLC · NCLL #3119</p>
            </section>

            <p className="article-disclaimer">Sources reviewed December 18, 2026. This article provides general lock and fire-door awareness, not a code interpretation, fire-door inspection, field certification, engineering evaluation, legal opinion, or security guarantee. Requirements and appropriate service depend on occupancy, adopted codes, local approvals, listing information, manufacturer instructions, the complete opening, and the authority having jurisdiction.</p>
          </div>

          <aside className="article-sidebar">
            <div className="sidebar-card">
              <h2>Read the labels first</h2>
              <p>Document the door, frame, listing marks, existing preparation, and installed hardware before choosing a replacement.</p>
            </div>
            <div className="sidebar-card">
              <h2>Test closing and latching</h2>
              <p>The complete opening should close and latch without pulling, lifting, slamming, or improvised hold-open methods.</p>
            </div>
            <div className="sidebar-card">
              <h2>Preserve safe exit</h2>
              <p>A lock change must not obstruct required inside release or turn fire-exit hardware into ordinary panic hardware.</p>
              <a className="btn btn-primary" href={phoneLink}><FaPhone aria-hidden="true" /> Call Now</a>
            </div>
          </aside>
        </div>
      </article>
    </main>
    <Footer />
  </>
);

export default FireRatedDoorLockReplacementGuidePost;
