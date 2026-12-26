import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { phoneLink } from '../data/cities';
import './Blog.css';

const RemovableDoorMullionGuidePost = ({ post }) => (
  <>
    <Header />
    <main>
      <article className="article-page">
        <header className="article-header">
          <div className="container article-heading">
            <Link to="/blog" className="article-back">← Security Blog</Link>
            <span className="blog-category">{post.category}</span>
            <h1>{post.title}</h1>
            <p className="article-lead">That center post may be what both doors latch into. Check what it does before planning a wide delivery or changing the hardware.</p>
            <div className="article-meta">Published {post.publishedDate} · {post.readingTime} · A Good Locksmith, LLC · NCLL #3119</div>
          </div>
        </header>
        <div className="container article-layout">
          <div className="article-content">
            <div className="article-callout article-callout-primary">
              <strong>Sometimes, but only if the opening was designed for it.</strong> A removable door mullion can make room for wide equipment. On many commercial double doors with rim panic bars, it also carries the strikes that hold both doors closed. Taking it out changes how the doors latch.
            </div>
            <p>Before a fixture delivery at a Dunn storefront or a sound-equipment move at a Harnett County church, check the doorway before the truck arrives. If there’s a post between the two doors, opening both leaves may still leave two narrow passages instead of one wide opening.</p>

            <h2>What is a removable door mullion?</h2>
            <p>A mullion is a vertical member between the door leaves. On an opening with two rim exit devices, the latches may meet strikes mounted on opposite sides of the post. That lets each leaf close and latch independently. <a href="https://www.vonduprin.com/en/products/options-accessories/mullions.html">Von Duprin’s product guide</a> distinguishes removable and keyed-removable versions designed for rim exit devices.</p>
            <p>Not every center member is removable. A strip attached to one leaf may be an astragal, which covers the meeting edge and moves with that door. Some pairs use vertical rods that latch at the top and/or bottom rather than into a center post. Don’t identify the hardware by appearance alone; check the labels and where each latch meets its strike.</p>

            <h2>Why is there a key cylinder in the center post?</h2>
            <p>On some models, the cylinder controls release of the post itself. It isn’t necessarily keyed like the exterior door trim and it doesn’t replace the inside panic bar. <a href="https://us.allegion.com/content/dam/allegion-us-2/web-files/von-duprin-/information-documents/Von_Duprin_98.99_Series_Catalog_106590.pdf#page=73">Von Duprin’s catalog</a> shows keyed options that lock back into place when correctly reinstalled. Verify the exact model rather than assuming every post works that way.</p>
            <p>If building staff don’t have the post key, don’t try unrelated keys or pry the post loose. Have the authorized property manager confirm which key and procedure apply. For a different issue—changing who can enter through the outside trim—see our <Link to="/blog/rekey-panic-bar-door-without-replacing-exit-device-nc">panic-bar rekeying guide</Link>.</p>

            <h2>What should staff check before and after a delivery?</h2>
            <ol>
              <li><strong>Confirm the opening and delivery route.</strong> Measure the widest part of the load and check turns and thresholds. If staff can’t verify that the post is removable and approved for the intended use, plan another route.</li>
              <li><strong>Keep required exits usable.</strong> Keep equipment and the post out of exit paths, and follow the site’s approved plan. <a href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.37">OSHA requires workplace exit routes to remain unobstructed</a> and safeguards such as fire doors to be kept in working order. If the opening is fire-rated, confirm the listed hardware combination and check with the responsible building or fire authority before changing how it operates.</li>
              <li><strong>Check both leaves after authorized reinstallation.</strong> Confirm the post is seated and secure, then check that each door closes normally, latches, and releases from inside using its own push bar. Don’t assume the second door works because the first one does. Report any failure promptly under the property’s safety procedures.</li>
            </ol>
            <p>Mike Galdine’s 35 years of locksmith experience inform a simple rule: check the whole opening before blaming one latch. If both doors stop latching after a move, check whether the post is seated or shifting. If just one leaf rubs or misses its strike, report which one and where. A loose fitting or damaged strike needs attention, not extra force. Our <Link to="/blog/commercial-panic-hardware-exit-door-safety-nc">panic-hardware checklist</Link> covers related exit-door warning signs.</p>

            <h2>Commercial door hardware help near Lillington</h2>
            <p>For a door in Lillington, Angier, Bunnlevel, Fuquay-Varina, Coats, Dunn, Erwin, Sanford, Harnett County, or nearby Wake County, tell A Good Locksmith which leaf isn’t working and whether the problem started after the post was moved. Photos of the door pair, the strikes, and the equipment labels help identify what needs attention.</p>
            <section className="article-cta">
              <h2>Do your double doors no longer latch reliably?</h2>
              <p>Call A Good Locksmith to discuss the panic hardware, lock, and strike. Structural repairs or approval of fire-rated changes may need a qualified door contractor or local authority.</p>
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

export default RemovableDoorMullionGuidePost;
