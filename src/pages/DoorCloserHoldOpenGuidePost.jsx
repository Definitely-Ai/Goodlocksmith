import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { phoneLink } from '../data/cities';
import './Blog.css';

const DoorCloserHoldOpenGuidePost = ({ post }) => (
  <>
    <Header />
    <main>
      <article className="article-page">
        <header className="article-header">
          <div className="container article-heading">
            <Link to="/blog" className="article-back">← Security Blog</Link>
            <span className="blog-category">{post.category}</span>
            <h1>{post.title}</h1>
            <p className="article-lead">Ten trips with a cart and one slow trip through a doorway are different problems. Start with how long you need the door open—and what that door must do when you’re finished.</p>
            <div className="article-meta">Published {post.publishedDate} · {post.readingTime} · A Good Locksmith, LLC · NCLL #3119</div>
          </div>
        </header>
        <div className="container article-layout">
          <div className="article-content">
            <div className="article-callout article-callout-primary">
              <strong>A hold-open door closer keeps the door open until released. A delayed-action closer gives people more time to pass and then closes the door on its own.</strong> They aren’t interchangeable, especially on a fire-rated opening or a door that needs to secure itself after each use.
            </div>
            <p>Suppose a Lillington office needs time to roll supplies through a doorway, or a Fuquay-Varina shop needs a wider window to bring in deliveries. Before shopping for a closer arm or reaching for a wedge, check whether the door is a fire door, a required exit, or a controlled entrance. Those details matter more than how the arm looks.</p>

            <h2>When does delayed action make more sense than hold-open?</h2>
            <p>Delayed action can help when someone needs extra time to move a cart or pass through, but the door should still close without a staff member returning to release it. <a href="https://us.allegion.com/en/resources/education/leading-the-industry/back-to-basics/lcn-door-closers.html">LCN’s door closer guide</a> describes delayed action as a separate feature. On some models it works only when the door opens into a specified range, so a door opened partway may close without the delay. Check the exact model, not just the word “adjustable.”</p>
            <p>Mechanical hold-open hardware, where suitable, keeps the door at an open position until someone releases it. If no one is assigned to close the door afterward, staff can leave a secure entrance open by mistake. If the goal is simply a smoother closing cycle, see our <Link to="/blog/commercial-door-closer-slams-wont-latch-nc">guide to a closer that slams or won’t latch</Link>.</p>

            <h2>Can a hold-open closer go on a fire door?</h2>
            <p>Don’t use a wedge, kick-down stop, or ordinary mechanical hold-open arm to defeat a fire door’s closing function. <a href="https://us.allegion.com/content/dam/allegion-us-2/web-files/lcn/information-documents/LCN_Fire-rated_Door_Closers_Article_116471.pdf#page=1">LCN’s fire-door hardware guidance</a> distinguishes mechanical hold-open arms from automatic-closing arrangements. For example, an approved system may use a magnet that releases on a fire-alarm signal so the closer can shut the door. The magnet doesn’t close or latch the door itself.</p>
            <p><a href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.36">OSHA’s workplace exit-route requirements</a> address protected openings that must remain closed or close automatically in an emergency. Whether a particular door can have an automatic-release hold-open arrangement depends on the opening and applicable requirements. Have the building’s responsible staff coordinate with the fire authority and qualified fire-alarm and door professionals before changing it.</p>

            <h2>What should you check before requesting service?</h2>
            <p>Mike Galdine’s 35 years of locksmith experience inform a practical rule: evaluate the full opening before changing a single part. With permission, note:</p>
            <ul>
              <li>Whether you need extra time for one trip or continuous opening for multiple trips.</li>
              <li>Whether the door already closes and latches without being pushed; a new hold-open feature won’t fix a dragging door or a misaligned strike.</li>
              <li>The closer model, the arm or track, and any labels on the door and frame. If you see wiring or a wall magnet, leave it in place and have facilities staff identify what it controls.</li>
              <li>Who will check the door afterward, particularly if it’s a key-controlled entrance. A closer moves the door; the latch and strike hold it shut.</li>
            </ul>
            <p>Holding the door physically open is also different from <Link to="/blog/panic-bar-dogging-fire-exit-hardware-nc">dogging a panic bar</Link>, which holds a compatible latch retracted. If the label or function is unclear, don’t try to find out by disabling the hardware.</p>

            <h2>Commercial door hardware help near Lillington</h2>
            <p>For commercial door questions in Lillington, Angier, Bunnlevel, Fuquay-Varina, Coats, Dunn, Erwin, Sanford, Harnett County, or nearby Wake County, tell A Good Locksmith what the door does now and what you need it to do during deliveries or normal traffic.</p>
            <section className="article-cta">
              <h2>Need help with a door that won’t close and latch reliably?</h2>
              <p>Call A Good Locksmith to discuss <Link to="/services/commercial-locksmith">commercial locks and compatible door hardware</Link>. Fire-alarm integration and code approval may require other qualified professionals.</p>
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

export default DoorCloserHoldOpenGuidePost;
