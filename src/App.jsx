import { useState } from 'react'
import './App.css'

const courses = [
  {
    title: 'Piano',
    text: 'Build strong technique and musical expression through classical and contemporary repertoire.',
    icon: '🎹',
  },
  {
    title: 'Voice',
    text: 'Develop healthy vocal technique, range, confidence, and stage presence.',
    icon: '🎤',
  },
  {
    title: 'Guitar',
    text: 'Learn acoustic and electric guitar through chords, rhythm, theory, and performance.',
    icon: '🎸',
  },
]

const gallery = [
  {
    src: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=900&q=85',
    alt: 'Live music performance',
  },
  {
    src: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=85',
    alt: 'Singer performing',
  },
  {
    src: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=900&q=85',
    alt: 'Sheet music and piano',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Levites Music Academy home">
          <span className="brand-mark" aria-hidden="true">L</span>
          <span>
            <strong>Levites</strong>
            <small>MUSIC ACADEMY</small>
          </span>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span><span></span><span></span>
        </button>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#courses" onClick={closeMenu}>Courses</a>
          <a href="#admissions" onClick={closeMenu}>Admissions</a>
          <a href="#gallery" onClick={closeMenu}>Gallery</a>
          <a href="#news" onClick={closeMenu}>News</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
        <a className="nav-cta" href="#admissions">Apply Now</a>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-backdrop"></div>
          <div className="hero-content">
            <p className="eyebrow">Welcome to Levites Music Academy</p>
            <h1>Unlock Your Musical Potential</h1>
            <p className="hero-lead">
              Inspiring excellence through music education, creativity, and purposeful training.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#courses">Explore Courses</a>
              <a className="button button-outline" href="#admissions">Apply for Admission</a>
            </div>
          </div>
          <a className="scroll-cue" href="#about" aria-label="Scroll to about section">
            <span></span>
          </a>
        </section>

        <section className="intro-section section" id="about">
          <div className="intro-image">
            <img
              src="https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=1100&q=85"
              alt="Piano and sheet music"
            />
            {/* <div className="experience-badge"><strong>10+</strong><span>Years of<br />Excellence</span></div> */}
          </div>
          <div className="intro-copy">
            <p className="eyebrow dark">About Our Academy</p>
            <h2>Where Talent Meets Purpose</h2>
            <p>
              Levites Music Academy is a vibrant learning community committed to nurturing musicians
              of every level. We combine skilled instruction, disciplined practice, and creative
              expression to help each student grow with confidence.
            </p>
            <p>
              Our vision is to raise excellent musicians and leaders who use their gifts to inspire,
              serve, and transform communities.
            </p>
            <div className="values-row">
              <div><span>01</span><strong>Excellence</strong></div>
              <div><span>02</span><strong>Integrity</strong></div>
              <div><span>03</span><strong>Creativity</strong></div>
            </div>
          </div>
        </section>

        <section className="courses-section section" id="courses">
          <div className="section-heading">
            <p className="eyebrow">Our Programs</p>
            <h2>Featured Courses</h2>
            <p>Structured training for beginners, intermediates, and advanced musicians.</p>
          </div>
          <div className="course-grid">
            {courses.map((course) => (
              <article className="course-card" key={course.title}>
                <div className="course-icon" aria-hidden="true">{course.icon}</div>
                <h3>{course.title}</h3>
                <p>{course.text}</p>
                <a href="#contact">Learn more <span>→</span></a>
              </article>
            ))}
          </div>
        </section>

        <section className="why-section section">
          <div className="why-copy">
            <p className="eyebrow">Why Choose Us</p>
            <h2>Training That Builds<br />More Than Musicians</h2>
            <div className="feature-list">
              <div><span>01</span><div><h3>Expert Instructors</h3><p>Learn with experienced tutors who make every lesson engaging and practical.</p></div></div>
              <div><span>02</span><div><h3>Practical Learning</h3><p>Balance theory, hands-on practice, ensemble work, and live performance.</p></div></div>
              <div><span>03</span><div><h3>Performance Opportunities</h3><p>Grow through recitals, concerts, showcases, and community events.</p></div></div>
            </div>
          </div>
          <div className="why-image">
            <img
              src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1100&q=85"
              alt="Music students in rehearsal"
            />
          </div>
        </section>

        <section className="admissions-section section" id="admissions">
          <div className="admissions-copy">
            <p className="eyebrow">Admissions</p>
            <h2>Begin Your Music Journey</h2>
            <p>We welcome students of all ages and experience levels. Our admissions team will guide you through course selection, fees, and placement.</p>
            <ul>
              <li>Age-appropriate learning pathways</li>
              <li>Flexible weekday and weekend sessions</li>
              <li>Initial assessment and consultation</li>
            </ul>
          </div>
          <form className="admissions-form" onSubmit={(event) => event.preventDefault()}>
            <h3>Request Information</h3>
            <label>
              Full name
              <input type="text" name="name" placeholder="Enter your name" required />
            </label>
            <label>
              Email address
              <input type="email" name="email" placeholder="Enter your email" required />
            </label>
            <label>
              Course of interest
              <select name="course" defaultValue="">
                <option value="" disabled>Select a course</option>
                <option>Piano</option>
                <option>Voice</option>
                <option>Guitar</option>
                <option>Music Theory</option>
              </select>
            </label>
            <button className="button button-primary" type="submit">Submit Application</button>
          </form>
        </section>

        <section className="gallery-section section" id="gallery">
          <div className="section-heading">
            <p className="eyebrow">Media Gallery</p>
            <h2>Life at Levites</h2>
          </div>
          <div className="gallery-grid">
            {gallery.map((item) => (
              <figure key={item.src}>
                <img src={item.src} alt={item.alt} />
              </figure>
            ))}
          </div>
        </section>

        <section className="news-section section" id="news">
          <div className="section-heading left">
            <p className="eyebrow">Latest News</p>
            <h2>Academy Updates</h2>
          </div>
          <div className="news-grid">
            <article>
              <span className="news-date">01 <small>JAN</small></span>
              <div><p>Admissions</p><h3>2027 Applications Will Now Open</h3><a href="#admissions">Read update →</a></div>
            </article>
            <article>
              <span className="news-date">12 <small>JAN</small></span>
              <div><p>Event</p><h3>New Student Showcase Concert</h3><a href="#gallery">View gallery →</a></div>
            </article>
          </div>
        </section>

        <section className="cta-section" id="contact">
          <div>
            <p className="eyebrow">Take the First Step</p>
            <h2>Ready to Make Music?</h2>
          </div>
          <a className="button button-light" href="mailto:info@levitesmusicacademy.com">Contact Us</a>
        </section>
      </main>

      <footer>
        <div className="footer-main">
          <div className="footer-brand">
            <a className="brand brand-light" href="#home">
              <span className="brand-mark" aria-hidden="true">L</span>
              <span><strong>Levites</strong><small>MUSIC ACADEMY</small></span>
            </a>
            <p>Empowering purpose through excellence in music education.</p>
          </div>
          <div>
            <h3>Explore</h3>
            <a href="#about">About Us</a>
            <a href="#courses">Courses</a>
            <a href="#admissions">Admissions</a>
            <a href="#gallery">Gallery</a>
          </div>
          <div>
            <h3>Contact</h3>
            <p>Iselu-Uku Aniocha North, Delta State</p>
            <a href="tel:+2348109425843">+234 810 942 5843</a>
            <a href="mailto:levitesmusicacademy2@gmail.com">levitesmusicacademy2@gmail.com</a>
          </div>
          <div>
            <h3>Follow Us</h3>
            <div className="social-links">
              <a href="#" aria-label="Facebook" title="Facebook">
                <svg viewBox="0 0 24 24" role="img" aria-hidden="true">
                  <path d="M14 8h3V4.2A13.8 13.8 0 0 0 13.2 4C10 4 8 6 8 9.4V12H5v4h3v8h4v-8h3.3l.7-4h-4V9.7c0-1.1.3-1.7 2-1.7Z" />
                </svg>
              </a>
              <a href="#" aria-label="Instagram" title="Instagram">
                <svg viewBox="0 0 24 24" role="img" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
                  <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>
              <a href="#" aria-label="YouTube" title="YouTube">
                <svg viewBox="0 0 24 24" role="img" aria-hidden="true">
                  <path d="M23 12s0-3.3-.42-4.8a2.9 2.9 0 0 0-2.05-2.05C18.95 4.75 12 4.75 12 4.75s-6.95 0-8.53.4A2.9 2.9 0 0 0 1.42 7.2C1 8.7 1 12 1 12s0 3.3.42 4.8a2.9 2.9 0 0 0 2.05 2.05c1.58.4 8.53.4 8.53.4s6.95 0 8.53-.4a2.9 2.9 0 0 0 2.05-2.05C23 15.3 23 12 23 12ZM9.75 15.5v-7l6.25 3.5-6.25 3.5Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Levites Music Academy. All rights reserved.</p>
          <div><a href="#">Privacy</a><a href="#">Terms</a></div>
        </div>
      </footer>

      <a
        className="whatsapp"
        href="https://wa.me/+2348109425843"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 32 32" role="img" aria-hidden="true">
          <path d="M16.04 3C8.85 3 3 8.82 3 15.98c0 2.29.61 4.52 1.78 6.48L3 29l6.69-1.74a13.1 13.1 0 0 0 6.35 1.62h.01C23.24 28.88 29 23.06 29 15.98S23.23 3 16.04 3Zm0 23.7h-.01a10.9 10.9 0 0 1-5.55-1.52l-.4-.24-3.97 1.04 1.06-3.87-.26-.4a10.74 10.9 0 0 1-1.66-5.73c0-5.99 4.91-10.86 10.79-10.86 2.88 0 5.59 1.11 7.63 3.14a10.7 10.7 0 0 1 3.15 7.72c0 5.99-4.9 10.72-10.78 10.72Zm5.91-8.03c-.32-.16-1.91-.94-2.21-1.05-.3-.11-.51-.16-.73.16-.22.32-.84 1.05-1.03 1.27-.19.22-.38.24-.7.08-.32-.16-1.36-.5-2.58-1.59a9.63 9.63 0 0 1-1.78-2.21c-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.22-.32.32-.54.11-.22.05-.41-.03-.57-.08-.16-.73-1.74-1-2.38-.26-.63-.53-.55-.73-.56h-.62c-.22 0-.57.08-.87.41-.3.32-1.14 1.11-1.14 2.71s1.16 3.14 1.32 3.36c.16.22 2.29 3.49 5.54 4.89.77.33 1.38.53 1.85.68.78.25 1.49.21 2.05.13.63-.09 1.91-.78 2.18-1.53.27-.76.27-1.4.19-1.53-.08-.14-.3-.22-.62-.38Z" />
        </svg>
      </a>
    </div>
  )
}

export default App
