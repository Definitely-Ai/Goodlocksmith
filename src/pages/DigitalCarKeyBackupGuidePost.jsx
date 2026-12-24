import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { phoneLink } from '../data/cities';
import './Blog.css';

const DigitalCarKeyBackupGuidePost = ({ post }) => (
  <>
    <Header />
    <main>
      <article className="article-page">
        <header className="article-header">
          <div className="container article-heading">
            <Link to="/blog" className="article-back">← Security Blog</Link>
            <span className="blog-category">{post.category}</span>
            <h1>{post.title}</h1>
            <p className="article-lead">If your phone doubles as your car key, find out what still works when the phone is missing or out of power—before you leave the fob at home.</p>
            <div className="article-meta">Published {post.publishedDate} · {post.readingTime} · A Good Locksmith, LLC · NCLL #3119</div>
          </div>
        </header>
        <div className="container article-layout">
          <div className="article-content">
            <div className="article-callout article-callout-primary">
              <strong>Keep a working spare fob if your vehicle supports one.</strong> Low-battery phone access depends on your vehicle, device, and settings. A missing phone is a separate problem: secure the device and review which digital keys still have access.
            </div>
            <p>If you can unlock and start your car with your phone, it’s easy to stop carrying the fob. Before relying on that setup for holiday trips from Harnett County to Sanford or southern Wake County, check how you’d get in and drive home if you dropped the phone, traded it in, or ran the battery flat.</p>

            <h2>Will a digital car key work when the phone battery dies?</h2>
            <p>Sometimes, but don’t count on it. <a href="https://support.apple.com/en-us/118271">Apple says some iPhones can use power reserve for Wallet car keys</a>. <a href="https://support.google.com/wallet/answer/12060041?hl=en">Google describes limited low-power operation</a> on supported setups, with settings such as passive entry or verification affecting whether it works. Neither is a reason to run the battery down on purpose or make the phone your only key.</p>
            <p>Check the manual for your exact vehicle and phone. On some setups you need to tap the phone at the door handle and place it on the in-car reader to start. Test the documented routine while your phone is charged and another working key is available. A dead vehicle battery is a different problem; see our guide to the <Link to="/blog/car-battery-dead-doors-locked-emergency-key-nc">emergency key blade when the car battery is dead</Link>.</p>

            <h2>What should you do if the phone is lost or stolen?</h2>
            <ol>
              <li><strong>Use the phone maker’s lost-device controls.</strong> Apple says marking the device as lost disables the Wallet car key on that device, but not keys you previously shared. Google directs Android users to Find Hub to secure the device and suspend the key. A Google remote action generally needs the phone to be on and connected; some vehicles offer an alternate removal option, which may not be immediate.</li>
              <li><strong>Check the vehicle’s authorized keys.</strong> Review shared users separately in your wallet or in the vehicle’s digital-key menu where supported. <a href="https://support.google.com/wallet/answer/13037118?hl=en">Google notes that some shared-key removals are not immediate</a>. If you can’t confirm removal, ask the automaker or dealer for the model-specific procedure.</li>
              <li><strong>Account for the physical keys too.</strong> If a fob went missing along with the phone, report both. Securing a phone is not a substitute for dealing with a <Link to="/blog/erase-lost-car-key-fob-from-vehicle-nc">lost physical car key or fob</Link>. Treat the wallet key, any shared credentials, and the physical fobs as separate items to check.</li>
            </ol>
            <p>If your car maker offers remote access through its own app, check that account separately. Don’t assume that removing a Wallet key also signs other phones out of the automaker’s app.</p>

            <h2>What should you test before a trip or phone trade-in?</h2>
            <ul>
              <li><strong>Test the backup by itself.</strong> Keep any active phones, watches, and other fobs out of the vehicle’s range so they don’t mask a bad spare. Confirm that the spare unlocks and starts the vehicle, following the owner’s manual.</li>
              <li><strong>Store it somewhere you can reach.</strong> Keep the spare outside the vehicle. For a trip, a trusted passenger can carry it separately from your phone rather than putting both in the same bag.</li>
              <li><strong>Set up the new phone before wiping the old one.</strong> Apple’s transfer instructions call for the previous device to be nearby and online. Google says Wallet key transfer is available only on select vehicles. Test the new phone before giving up the old one, then confirm which devices still have access.</li>
            </ul>

            <h2>When to call a locksmith—and when to call the automaker</h2>
            <p>Mike Galdine’s 35 years of locksmith experience inform a practical distinction: diagnose the key you actually use. If the fob won’t unlock or start the vehicle on its own, ask about <Link to="/services/car-key-replacement">car key replacement or a compatible spare fob</Link>. If the fob works and the problem is wallet pairing, phone compatibility, or account access, start with your vehicle manual, phone support, or the automaker.</p>
            <p>For physical car-key help in Lillington, Angier, Bunnlevel, Coats, Dunn, Erwin, Sanford, Fuquay-Varina, and nearby communities in Harnett and Wake counties, have your location, vehicle year, make, model, and proof of ownership ready. Service depends on vehicle compatibility and availability.</p>
            <section className="article-cta">
              <h2>Need a working backup car key?</h2>
              <p>Tell A Good Locksmith what you still have—a working fob, a phone key, or neither—so we can discuss the right physical-key options for your vehicle.</p>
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

export default DigitalCarKeyBackupGuidePost;
