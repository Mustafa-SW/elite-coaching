import { FaWhatsapp } from "react-icons/fa";
import {
  FiAward,
  FiEdit3,
  FiFileText,
  FiMail,
  FiMapPin,
  FiSmile,
  FiTarget,
  FiVideo,
} from "react-icons/fi";
import Header from "./Header";
import Terms from "./Terms";
import { contact, courses, lastUpdated, reasons, whatsappLink } from "./content";

const icons = {
  foundation: FiAward,
  live: FiVideo,
  friendly: FiSmile,
  practice: FiTarget,
  notes: FiFileText,
  tests: FiEdit3,
};

export default function Site() {
  return (
    <>
      <Header />
      <main>
        <section id="home" className="hero">
          <div className="wrap">
            <img className="hero-logo" src="/images/logo.svg" alt="Elite Coaching logo" width="96" height="96" />
            <p className="eyebrow">Live batches for Class 9 &amp; 10</p>
            <h1>
              Elite <span>Coaching</span>
            </h1>
            <p className="lead">
              Join Elite Coaching’s live, beginner-friendly batches for Math, Science and
              Languages. Master real fundamentals, build concepts you can actually apply, and ace
              your academics with clarity.
            </p>
            <a className="btn" href="#courses">Explore Courses</a>

            <h2 className="why">Why Join?</h2>
            <ul className="reasons">
              {reasons.map(({ icon, text }) => {
                const Icon = icons[icon];
                return (
                  <li key={text}>
                    <Icon aria-hidden="true" />
                    <span>{text}</span>
                  </li>
                );
              })}
            </ul>

            <picture className="banner">
              {/* Still image for visitors who turn off animations */}
              <source media="(prefers-reduced-motion: reduce)" srcSet="/images/level-up.png" />
              <img src="/images/level-up.gif" alt="Elite Coaching: Level up your future" width="720" height="300" />
            </picture>
          </div>
        </section>

        <section id="about" className="band">
          <div className="wrap about">
            <div className="about-logo">
              <img src="/images/logo.svg" alt="Elite Coaching logo" width="220" height="220" />
            </div>
            <div>
              <h2>About Us</h2>
              <p>
                We are a team of experienced coaches teaching students the knowledge and skills
                they need to lead the century. Starting early on complex fundamentals gives you an
                edge, building a solid base for solving real-world problems.
              </p>
            </div>
          </div>
        </section>

        <section id="courses">
          <div className="wrap">
            <h2>Our Courses</h2>
            <div className="cards">
              {courses.map((course) => (
                <article className="card" key={course.title}>
                  <img src={course.image} alt={course.alt} width="640" height="360" />
                  <div className="card-body">
                    <h3>{course.title}</h3>
                    <ul>
                      {course.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <p className="offer">Limited time offer · Module 1</p>
                    <div className="buy">
                      <a
                        className="btn"
                        href={whatsappLink(
                          `Hi Elite Coaching! I want to register for Module 1 of the ${course.title} (Rs ${course.price}).\nStudent name:\nClass:\nParent/guardian name and phone:`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Register Now
                      </a>
                      <p className="price">
                        <del aria-label={`Original price ${course.oldPrice} rupees`}>₹{course.oldPrice}/-</del>
                        <strong aria-label={`Offer price ${course.price} rupees`}>₹{course.price}/-</strong>
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Terms />

        <section id="contact">
          <div className="wrap">
            <h2>Contact Us</h2>
            <ul className="contacts">
              <li>
                <a href={whatsappLink("Hi Elite Coaching! I have a question.")} target="_blank" rel="noopener noreferrer">
                  <FaWhatsapp className="wa" aria-hidden="true" />
                  <b>WhatsApp</b>
                  <span>{contact.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`}>
                  <FiMail aria-hidden="true" />
                  <b>Email</b>
                  <span>{contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FiMapPin aria-hidden="true" />
                  <b>Location</b>
                  <span>{contact.address}</span>
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap footer-row">
          <p>© 2026 Elite Coaching</p>
          <p>Last Updated: {lastUpdated}</p>
        </div>
      </footer>
    </>
  );
}
