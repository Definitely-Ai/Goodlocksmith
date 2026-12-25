import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { phoneLink } from '../data/cities';
import './Blog.css';

const SmartLockDoorStatusGuidePost = ({ post }) => (
  <>
    <Header />
    <main>
      <article className="article-page">
        <header className="article-header">
          <div className="container article-heading">
            <Link to="/blog" className="article-back">← Security Blog</Link>
            <span className="blog-category">{post.category}</span>
            <h1>{post.title}</h1>
            <p className="article-lead">The app can know where the deadbolt is without knowing whether the door is shut. Here’s how to tell what your smart lock actually reports.</p>
            <div className="article-meta">Published {post.publishedDate} · {post.readingTime} · A Good Locksmith, LLC · NCLL #3119</div>
          </div>
        </header>
        <div className="container article-layout">
          <div className="article-content">
            <div className="article-callout article-callout-primary">
              <strong>“Locked” doesn’t necessarily mean “closed.”</strong> A deadbolt can extend while the door is ajar. Unless your setup also reports door position, the app may have no way to tell you that the door is open.
            </div>
            <p>Imagine you’ve just unloaded the car after a holiday visit in Angier or Fuquay-Varina. You tap Lock from the kitchen, then notice the side door never clicked shut. The app may be correctly reporting the lock’s state even though the bolt is sticking out into the air instead of sitting in the frame.</p>

            <h2>Check for two separate readings in the app</h2>
            <p><strong>Lock status</strong> tells you what the lock reports about its mechanism. <strong>Door status</strong> tells you what a compatible door-position sensor detects about the door itself. For example, <a href="https://support.shopyalehome.com/en_us/app-displays-the-door-is-open-when-the-door-closed-BkBctOX29">Yale explains that its app can show both readings</a>, but without DoorSense installed, that setup shows only lock status. Check your exact model and app: the presence of an auto-lock setting doesn’t tell you whether there’s a door sensor.</p>
            <p>Even when both readings look right, the app isn’t a physical inspection. At the door, check that it closes and latches normally and that the deadbolt moves fully into the strike opening in the frame without forcing it. Mike Galdine’s 35 years of locksmith experience inform that practical distinction: verify that the hardware works at the door before relying on the convenience features.</p>

            <h2>Does auto-lock wait for the door to close?</h2>
            <p>Not always. <a href="https://support.august.com/how-do-i-enable-auto-lock-BkICUL1ROG">August’s Smart Lock Pro guidance</a> gives an example: without DoorSense, the auto-lock timer runs regardless of door position. On supported Yale setups with a sensor installed and calibrated, <a href="https://support.shopyalehome.com/intelligent-auto-lock-with-doorsensetm-SkdySjMuV">Yale describes an option to lock after the door is detected closed</a>. A timer and a close-triggered setting do different jobs, and neither pulls the door shut for you.</p>

            <h2>How to check a status mismatch without getting locked out</h2>
            <ol>
              <li><strong>Start with backup access.</strong> Stay on the inside and make sure you have a working backup for your model before testing automatic locking. Keep the bolt retracted when swinging the door; don’t close it against an extended bolt.</li>
              <li><strong>Observe the door without forcing anything.</strong> Compare the app’s door-position reading, if available, with what you see as the door opens and closes. If a closed door consistently shows as open, check the sensor placement and calibration instructions for your model. Yale identifies placement and calibration as two possible causes on its supported setups.</li>
              <li><strong>Check the bolt separately.</strong> With the door shut normally, the bolt should move smoothly into the strike. If it binds only when shut, or you have to push on the door to finish locking it, see our <Link to="/blog/deadbolt-wont-lock-door-alignment-nc">guide to deadbolt and strike alignment</Link>. Recalibrating a sensor won’t straighten a sagging door or clear an obstructed bolt pocket.</li>
            </ol>
            <p>If you can’t verify the door remotely, ask an authorized person to check it in person instead of repeatedly sending a lock command to a door that may be ajar. If you’re buying a replacement, our <Link to="/blog/will-smart-lock-fit-existing-door-nc">smart-lock fit guide</Link> explains what to check before choosing hardware.</p>

            <h2>Smart-lock help in Harnett County and nearby areas</h2>
            <p>A Good Locksmith provides <Link to="/services/smart-lock-installation">smart-lock installation for compatible doors</Link>. For a door in Lillington, Angier, Bunnlevel, Coats, Dunn, Erwin, Sanford, Fuquay-Varina, or nearby Harnett and Wake County communities, tell Mike the lock model, what the app reports, and whether the door latches and the bolt moves freely.</p>
            <section className="article-cta">
              <h2>Not sure whether it’s the lock, the sensor, or the door?</h2>
              <p>Call A Good Locksmith to discuss the opening and which checks or service options make sense.</p>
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

export default SmartLockDoorStatusGuidePost;
