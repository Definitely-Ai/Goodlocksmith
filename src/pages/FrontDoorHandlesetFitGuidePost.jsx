import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { phoneLink } from '../data/cities';
import './Blog.css';

const FrontDoorHandlesetFitGuidePost = ({ post }) => (
  <>
    <Header />
    <main>
      <article className="article-page">
        <header className="article-header">
          <div className="container article-heading">
            <Link to="/blog" className="article-back">← Security Blog</Link>
            <span className="blog-category">{post.category}</span>
            <h1>{post.title}</h1>
            <p className="article-lead">The new grip can line up with the latch and still miss the screw hole at the bottom. Measure the mounting points before choosing a replacement.</p>
            <div className="article-meta">Published {post.publishedDate} · {post.readingTime} · A Good Locksmith, LLC · NCLL #3119</div>
          </div>
        </header>
        <div className="container article-layout">
          <div className="article-content">
            <div className="article-callout article-callout-primary">
              <strong>Measure from the center of the lower latch bore to the center of the bottom mounting hole.</strong> Then compare that distance with the new handleset’s template. An adjustable bottom post can reuse some existing holes, but only within its specified range.
            </div>
            <p>If you’re replacing a long front-door grip on a home in Angier or updating an older entry in Dunn, two handlesets can look the same online and still use different holes. The dimension that trips people up is often under the grip, not in the deadbolt.</p>

            <h2>Which measurements tell you whether the handleset fits?</h2>
            <ol>
              <li><strong>Lower mounting screw:</strong> Measure from the center of the large hole for the latch mechanism to the center of the small hole below the grip. <a href="https://www.kwikset.com/support/productdetail/arlington-handleset-deadbolt-keyed-both-sides-exterior-only-featuring-smartkey?bvstate=pg%3A2%2Fct%3Aq">Kwikset’s handleset support</a> identifies this center-to-center measurement for matching a replacement. Don’t measure the decorative grip end to end.</li>
              <li><strong>Deadbolt spacing and hole sizes:</strong> Record the distance between the centers of the two large holes and check their diameters against the exact template. Even if the bolt and latch fit separately, long trim can collide or fail to sit flat.</li>
              <li><strong>Backset, thickness, and handing:</strong> Measure from the door edge to the center of the bore, and measure the thickness of the door itself. Check the latch and faceplate requirements and whether the inside lever needs a left- or right-hand version. See our guides to <Link to="/blog/what-is-door-lock-backset-measurement-nc">measuring lock backset</Link> and <Link to="/blog/left-right-door-lock-handing-guide-nc">identifying door handing</Link>.</li>
            </ol>
            <p>If a decorative cap hides the bottom screw or you can’t see the bore centers, take clear photos inside, outside, and along the door edge. Keep the existing hardware working until you know the replacement will fit.</p>

            <h2>Can an adjustable through-bolt reuse the old hole?</h2>
            <p>It can if the old hole falls within the adjustment range for that model and the rest of the hardware fits. The through-bolt secures the bottom of the outside grip through the door. <a href="https://www.schlage.com/content/dam/sch-us/documents/pdf/installation-manuals/Schlage_F60_F62_F93_IS.pdf#page=1">Schlage’s F-Series installation template</a> shows it as a separate mounting point. “Adjustable” does not mean the hardware will fit every existing opening.</p>
            <p>Mike Galdine’s 35 years of locksmith experience inform a useful rule: choose hardware to match the door before changing the door to match the hardware. If the post misses its hole, don’t pull it into place with the screw or leave the grip unsupported. Check whether another model fits. Also compare the footprint of the old and new trim; the new set might expose an unused hole or an unfinished patch.</p>

            <h2>Do you need to replace the deadbolt too?</h2>
            <p>Not necessarily. On some doors the lower handleset operates only the latch, and the deadbolt is separate. You may be able to keep a sound deadbolt if the replacement trim clears it. A connected mechanism, one-piece trim, or a paired door with non-operating matching trim needs a closer look. Our <Link to="/blog/replace-door-knob-keep-deadbolt-nc">guide to keeping an existing deadbolt</Link> explains that distinction.</p>
            <p>After installation, check that the grip and trim sit securely, the latch retracts and returns, and the deadbolt moves freely. Test with the door open first, then closed, keeping a working key with you. Don’t force a bolt that only binds when the door is closed.</p>

            <h2>Get help matching front-door hardware</h2>
            <p>For a door in Lillington, Angier, Bunnlevel, Fuquay-Varina, Coats, Dunn, Erwin, Sanford, Harnett County, or nearby Wake County, have your measurements, photos, and the replacement model ready. Mention if you want to keep your deadbolt or existing key.</p>
            <section className="article-cta">
              <h2>Not sure the replacement handleset will line up?</h2>
              <p>Call A Good Locksmith to discuss the existing holes and compatible residential lock hardware before you drill.</p>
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

export default FrontDoorHandlesetFitGuidePost;
