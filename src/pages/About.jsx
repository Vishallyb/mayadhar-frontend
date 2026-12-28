import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import API from "../utils/api";
import { PHONE_TEL } from "../data/contactInfo";
import TestimonialCards from "../components/TestimonialCards";
import sanjayRana from "../images/sanjay-rana.jpeg";
import maanvenderChauhan from "../images/maanvender-chauhan.jpeg";

const GOLD = "#D4AF37";
const GOLD_DARK = "#9A7418";
const BLACK = "#090909";
const CREAM = "#F7F5EF";


const defines = [
  ["01", "Expertise", "Deep market understanding and a commitment to identifying meaningful opportunities. We study projects, locations, developers and pricing closely, so our advice rests on evidence — not noise."],
  ["02", "Trust", "Transparency, honesty and putting our clients' interests first. Clear information, verified details and straight answers, even when the straight answer is “wait” or “walk away.”"],
  ["03", "Personal Guidance", "Professional service with a friendly, approachable touch. You will never be treated as a lead in a spreadsheet. We listen first, understand what you are truly looking for, and then guide you accordingly."],
  ["04", "Beyond Transactions", "Building lasting relationships rather than simply closing deals. Our work does not end at registration. We remain a call away — for the next decision, the next opportunity, the next chapter."],
];

const services = [
  ["01", "Residential Advisory", "Homes, apartments, villas, floors and residential plots across the Tricity — matched to your family, your lifestyle and your budget."],
  ["02", "Commercial Advisory", "Retail spaces, offices, shop-cum-offices and commercial plots for businesses and investors seeking the right address for growth."],
  ["03", "Investment Guidance", "Opportunity identification backed by location study, developer track record, approval status and pricing analysis — so you invest with clarity, not speculation."],
  ["04", "End-to-End Support", "From shortlisting and site visits to negotiation, documentation and registration, we walk with you through every step of the journey."],
];

const steps = [
  ["01", "Listen", "We begin with your aspirations, constraints and timeline, not with a list of properties."],
  ["02", "Understand", "We study your requirement against the market: locations, projects, approvals and true pricing."],
  ["03", "Guide", "We present verified options with honest pros and cons, and accompany you on site visits."],
  ["04", "Decide Together", "No pressure, no rush. We help you weigh the decision until it feels right."],
  ["05", "Stand By You", "Through negotiation, paperwork and registration — and long after, as your real estate partner."],
];

const leaders = [
  { name: "Mr. Sanjay Rana", role: "Founder", image: sanjayRana },
  { name: "Mr. Maanvender Chauhan", role: "Designated Partner", image: maanvenderChauhan },
];


export default function About() {
  const [testimonials, setTestimonials] = useState(undefined);
  useEffect(() => {
    let alive = true;
    API.get("/testimonials").then((r) => alive && setTestimonials(r.data || [])).catch(() => alive && setTestimonials(null));
    return () => { alive = false; };
  }, []);
  const testimonialList = testimonials || [];

  // newest articles from Admin → Blog
  const [blogs, setBlogs] = useState([]);
  useEffect(() => {
    let alive = true;
    API.get("/blogs").then((r) => alive && setBlogs((r.data || []).slice(0, 3))).catch(() => {});
    return () => { alive = false; };
  }, []);
  return (
    <div className="about-page">

      <Header />

      {/* =========================================================
          HERO
      ========================================================= */}

      <section className="about-hero">

        <div className="about-hero-overlay" />
        <div className="about-hero-glow" />
        <div className="about-hero-grid" />

        <div className="about-container about-hero-inner">

          <div className="about-kicker">
            MAYADHAR ESTATE
          </div>

          <h1>
            Beyond Property.
            <br />
            <span>Towards Possibility.</span>
          </h1>

          <p>
            Rooted in Values. Guided by Wisdom. Built on Trust.
          </p>

          <div className="about-hero-actions">

            <a href="/search" className="about-btn about-btn-gold">
              Explore Properties
            </a>

            <a href={PHONE_TEL} className="about-btn about-btn-light">
              Talk to Us
            </a>

          </div>

        </div>

      </section>


      {/* =========================================================
          WHO WE ARE
      ========================================================= */}

      <section className="about-section about-who">

        <div className="about-container about-two-col">

          <div className="about-real-image">

            <img
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=88"
              alt="Premium modern home interior"
            />

            <div className="image-overlay-card">
              <span>20 YEARS OF EXPERIENCE</span>
              <strong>Mayadhar Estate</strong>
              <small>Real Estate Consultants</small>
            </div>

            <div className="image-corner-number">01</div>

          </div>


          <div className="about-copy">

            <div className="about-eyebrow">WHO WE ARE</div>

            <h2>
              About <span>Mayadhar Estate</span>
            </h2>

            <p>
              At Mayadhar Estate, we believe real estate is more than buying,
              selling or investing in property. It is about understanding
              aspirations, recognising opportunities and helping people build
              their futures.
            </p>

            <p>
              A home is where a family's story unfolds. An investment is where
              a future takes shape. A commercial space is where an ambition
              finds its address. Behind every property decision is a life
              decision — and that is exactly how we approach our work.
            </p>

            <p>
              With 20 years of experience, we serve homebuyers, investors and
              businesses across the Tricity region of Punjab — Chandigarh,
              Mohali and Panchkula — and in Gurugram and Noida in the NCR, with
              deep local knowledge, verified information and guidance that puts
              your interests first, always.
            </p>

            <div className="about-company">
              <div><span>Business name</span><b>Mayadhar Estate LLP</b></div>
              <div><span>GST Number</span><b>GSTIN-03ACJFM6118L1Z3</b></div>
            </div>

          </div>

        </div>

      </section>


      {/* =========================================================
          MEANING + PHILOSOPHY — open two-column text
      ========================================================= */}

      <section className="about-section about-values">

        <div className="about-container">

          <div className="values-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))" }}>

            <article className="value-card">
              <div className="value-top">
                <span>01</span>
                <i>↗</i>
              </div>
              <h3>The Meaning of Mayadhar</h3>
              <p>
                The name Mayadhar draws inspiration from the Sanskrit words
                Māyā and Dhara — the manifest world, and that which holds or
                carries it.
              </p>
              <p>
                It represents the world of possibilities, spaces and legacies
                we help create. Every plot of land, every home, every address
                carries a possibility within it. Our work is to help you see
                that possibility clearly — and to hold your trust with the same
                steadiness the name promises.
              </p>
            </article>

            <article className="value-card">
              <div className="value-top">
                <span>02</span>
                <i>↗</i>
              </div>
              <h3>Our Philosophy</h3>
              <p>
                Inspired by the philosophies of Shiva, Shakti and the Siddha
                traditions, we embrace the pursuit of wisdom, mastery and
                excellence.
              </p>
              <p>
                Shiva represents stillness, clarity and the unshakeable
                foundation. Shakti represents energy, creation and movement.
                Together, they reflect what great real estate decisions
                require: a calm, clear mind and the energy to act at the right
                moment.
              </p>
              <p>
                Siddha signifies accomplishment and perfection. We aspire to be
                the Siddhas of our industry — through knowledge, experience,
                dedication and integrity. Mastery, for us, is not a claim. It
                is a practice, refined with every client, every site visit and
                every decision we help you make.
              </p>
            </article>

          </div>

        </div>

      </section>


      {/* =========================================================
          WHAT DEFINES US — numbered rows
      ========================================================= */}

      <section className="about-section ab-rows-sec">
        <div className="about-container">

          <div className="about-heading-center">
            <div className="about-eyebrow">WHAT DEFINES US</div>
            <h2>
              The principles behind <span>every recommendation.</span>
            </h2>
          </div>

          <div className="ab-rows">
            {defines.map(([num, title, text]) => (
              <div className="ab-row" key={title}>
                <span className="ab-row-num">{num}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* =========================================================
          WHAT WE DO — dark band, four columns
      ========================================================= */}

      <section className="about-section ab-dark">
        <div className="about-container">

          <div className="about-heading-center">
            <div className="about-eyebrow">WHAT WE DO</div>
            <h2>
              Advice that covers <span>the whole journey.</span>
            </h2>
          </div>

          <div className="ab-cols">
            {services.map(([num, title, text]) => (
              <div className="ab-col" key={title}>
                <span className="ab-col-num">{num}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* =========================================================
          HOW WE WORK — step timeline
      ========================================================= */}

      <section className="about-section ab-steps-sec">
        <div className="about-container">

          <div className="about-heading-center">
            <div className="about-eyebrow">HOW WE WORK</div>
            <h2>
              Five steps, <span>no pressure.</span>
            </h2>
          </div>

          <ol className="ab-steps">
            {steps.map(([num, title, text]) => (
              <li key={title}>
                <span className="ab-step-dot">{num}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>

        </div>
      </section>


      {/* =========================================================
          VISION + PROMISE — large quotes
      ========================================================= */}

      <section className="about-section ab-quotes-sec">
        <div className="about-container ab-quotes">

          <blockquote>
            <small>OUR VISION</small>
            <p>
              To establish Mayadhar Estate as a distinguished and trusted name
              in real estate, recognised for its integrity, expertise,
              meaningful relationships and pursuit of excellence.
            </p>
          </blockquote>

          <blockquote>
            <small>OUR PROMISE</small>
            <p>
              We don't just help you find a property. We help you understand
              its value, discover its possibilities and move forward with
              confidence.
            </p>
          </blockquote>

        </div>
      </section>


      {/* =========================================================
          LEADERSHIP
      ========================================================= */}

      <section className="about-section about-leaders">

        <div className="about-container">

          <div className="about-heading-row">

            <div>

              <div className="about-eyebrow">
                OUR TEAM
              </div>

              <h2>
                Visionary <span>Real Estate Leaders</span>
              </h2>

            </div>

            <p>
              Experienced professionals bringing market knowledge and
              client-focused real estate guidance.
            </p>

          </div>


          <div className="leaders-grid">

            {leaders.map((person, index) => (

              <article
                className="leader-card"
                key={person.name}
              >

                <div className="leader-image-wrap">

                  <img
                    src={person.image}
                    alt={`${person.name} professional portrait`}
                  />

                  <div className="leader-number">
                    0{index + 1}
                  </div>

                </div>


                <div className="leader-content">

                  <div className="leader-role">
                    {person.role}
                  </div>

                  <h3>
                    {person.name}
                  </h3>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* =========================================================
          BLOGS
      ========================================================= */}

      {blogs.length > 0 && (
      <section className="about-section about-news">

        <div className="about-container">

          <div className="about-heading-row">

            <div>

              <div className="about-eyebrow">
                READ FROM OUR BLOGS & NEWS
              </div>

              <h2>
                Insights for <span>smarter decisions.</span>
              </h2>

            </div>

            <a
              href="/blog/"
              className="news-link"
            >
              View All Articles <span>↗</span>
            </a>

          </div>


          <div className="blog-grid">

            {blogs.map((blog) => (

              <article
                className="blog-card"
                key={blog.slug || blog.id}
              >

                <div className="blog-image">

                  {blog.image && <img src={blog.image} alt={blog.title} />}

                  <span>
                    {blog.category}
                  </span>

                </div>


                <div className="blog-content">

                  <small>
                    {blog.publishedAt && new Date(blog.publishedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  </small>

                  <h3>
                    {blog.title}
                  </h3>

                  <p>
                    {blog.excerpt}
                  </p>

                  <a href={`/blog/${blog.slug}`}>
                    Read Article <span>→</span>
                  </a>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>
      )}


      {/* =========================================================
          TESTIMONIALS
          HOME PAGE STYLE
      ========================================================= */}

      {testimonialList.length > 0 && (
      <section className="about-section about-testimonials hw-testimonials-premium">

        <div className="about-container">

          <div className="hw-testimonial-heading">

            <div className="hw-testimonial-eyebrow">

              <span></span>

              <strong>
                REAL STORIES, REAL HOMES
              </strong>

              <span></span>

            </div>

            <h2>
              Customer Testimonials
            </h2>

            <p>
              Hear from our happy homeowners who found their dream properties
              with us.
            </p>

          </div>


          <TestimonialCards items={testimonialList} limit={4} />

        </div>

      </section>
      )}


      {/* =========================================================
          CTA
      ========================================================= */}

      {/*
      <section className="about-cta">

        <div className="about-container about-cta-inner">

          <div>

            <div className="about-eyebrow light">
              MAKE THE RIGHT MOVE
            </div>

            <h2>
              Looking for the right property in NCR?
            </h2>

            <p>
              Speak with the Mayadhar Estate team for property guidance tailored
              to your requirements.
            </p>

          </div>

          <a
            href="/contact/"
            className="about-btn about-btn-gold"
          >
            Connect With Us
          </a>

        </div>

      </section>
      */}


      <Footer />


      {/* =========================================================
          CSS
      ========================================================= */}

      <style>{`

        * {
          box-sizing: border-box;
        }


        .about-page {
          min-height: 100vh;
          background: #f7f7f5;
          color: #111111;
          font-family: "Manrope","Inter",Arial,sans-serif;
          overflow: hidden;
          -webkit-font-smoothing: antialiased;
        }


        .about-page,
        .about-page *,
        .about-page input,
        .about-page select,
        .about-page button,
        .about-page textarea {
          font-family: "Manrope","Inter",Arial,sans-serif !important;
        }


        .about-container {
          width: min(1180px, calc(100% - 40px));
          margin: 0 auto;
        }


        /* =====================================================
           HERO
        ===================================================== */

        .about-hero {
          min-height: 500px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          text-align: center;

          background-image: url("https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=90");
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;

          color: #fff;
        }

        .about-hero:after {
          display: none;
          content: "";
          position: absolute;

          width: 580px;
          height: 580px;

          right: -180px;
          bottom: -260px;

          border: 1px solid rgba(212,175,55,.34);
          border-radius: 50%;

          box-shadow:
            0 0 0 65px rgba(212,175,55,.045),
            0 0 0 130px rgba(212,175,55,.025);

          pointer-events: none;
        }


        .about-hero-glow {
          display: none;
          position: absolute;

          width: 500px;
          height: 500px;

          right: 10%;
          top: 8%;

          border-radius: 50%;

          background: rgba(212,175,55,.08);

          filter: blur(85px);

          pointer-events: none;
        }


        .about-hero-grid {
          display: none;
        }


        .about-hero-overlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(90deg, rgba(5,20,38,.92) 0%, rgba(8,23,42,.72) 45%, rgba(5,18,34,.78) 100%);
        }


        .about-hero-inner {
          position: relative;
          z-index: 2;

          width: 100%;

          padding: 120px 20px 70px;

          text-align: center;
        }


        .about-kicker,
        .about-eyebrow {
          color: ${GOLD};
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 2px;
        }


        .about-hero h1 {
          max-width: 760px;

          margin: 15px auto 0;

          color: #fff;

          font-size: clamp(38px,5vw,64px);
          line-height: 1.08;

          font-weight: 850;

          letter-spacing: -2px;
        }


        .about-hero h1 span {
          color: ${GOLD};
          display: block;
        }


        .about-hero p {
          max-width: 600px;

          margin: 20px auto 0;

          color: rgba(255,255,255,.78);

          font-size: 14px;
          line-height: 1.8;
        }


        /* ---- About: section designs ---- */
        .about-company { margin-top: 22px; padding: 18px 22px; border: 1px solid rgba(154,116,24,.35); border-left: 4px solid ${GOLD}; border-radius: 10px; background: #fffdf6; display: grid; gap: 10px; }
        .about-company div { display: grid; grid-template-columns: 120px 1fr; gap: 12px; align-items: baseline; font-size: 14px; }
        .about-company span { color: ${GOLD_DARK}; font-size: 11px; font-weight: 800; letter-spacing: 1.5px; text-transform: uppercase; }
        .about-company b { color: #111; font-weight: 700; line-height: 1.5; }
        .about-company a { color: inherit; text-decoration: none; }
        @media (max-width: 560px) { .about-company div { grid-template-columns: 1fr; gap: 2px; } }

        .ab-rows-sec { background: ${CREAM}; }
        .ab-rows { max-width: 980px; margin: 36px auto 0; }
        .ab-row { display: grid; grid-template-columns: 90px 240px 1fr; gap: 24px; align-items: baseline; padding: 26px 0; border-top: 1px solid rgba(9,9,9,.14); }
        .ab-row:last-child { border-bottom: 1px solid rgba(9,9,9,.14); }
        .ab-row-num { font-size: 44px; font-weight: 800; line-height: 1; color: transparent; -webkit-text-stroke: 1.2px ${GOLD_DARK}; }
        .ab-row h3 { margin: 0; font-size: 20px; color: ${BLACK}; }
        .ab-row p { margin: 0; color: #555; font-size: 14.5px; line-height: 1.8; }

        .ab-dark { background: ${BLACK}; }
        .ab-dark .about-heading-center h2 { color: #fff; }
        .ab-dark .about-heading-center h2 span { color: ${GOLD}; }
        .ab-cols { display: grid; grid-template-columns: repeat(4, 1fr); margin-top: 44px; }
        .ab-col { padding: 6px 28px; border-left: 1px solid rgba(212,175,55,.35); }
        .ab-col:first-child { border-left: 0; padding-left: 0; }
        .ab-col-num { display: block; color: ${GOLD}; font-size: 12px; font-weight: 800; letter-spacing: 2px; margin-bottom: 14px; }
        .ab-col h3 { margin: 0 0 12px; font-size: 19px; color: #fff; }
        .ab-col p { margin: 0; color: rgba(255,255,255,.68); font-size: 13.5px; line-height: 1.8; }

        .ab-steps-sec { background: #fff; }
        .ab-steps { list-style: none; margin: 48px 0 0; padding: 0; display: grid; grid-template-columns: repeat(5, 1fr); position: relative; }
        .ab-steps::before { content: ""; position: absolute; top: 25px; left: 10%; right: 10%; height: 2px; background: linear-gradient(90deg, ${GOLD}, ${GOLD_DARK}); opacity: .55; }
        .ab-steps li { position: relative; text-align: center; padding: 0 14px; }
        .ab-step-dot { position: relative; z-index: 1; display: inline-grid; place-items: center; width: 52px; height: 52px; border-radius: 50%; background: ${BLACK}; color: ${GOLD}; font-weight: 800; font-size: 14px; border: 3px solid #fff; box-shadow: 0 0 0 1.5px ${GOLD}; }
        .ab-steps h3 { margin: 18px 0 8px; font-size: 18px; color: ${BLACK}; }
        .ab-steps p { margin: 0; color: #666; font-size: 13.5px; line-height: 1.75; }

        .ab-quotes-sec { background: linear-gradient(135deg, #fbf3da 0%, ${CREAM} 60%); }
        .ab-quotes { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; }
        .ab-quotes blockquote { margin: 0; position: relative; padding-top: 38px; }
        .ab-quotes blockquote::before { content: "“"; position: absolute; top: -22px; left: -4px; font-size: 110px; line-height: 1; font-family: Georgia, serif; color: ${GOLD}; opacity: .8; }
        .ab-quotes small { display: block; font-size: 11px; font-weight: 800; letter-spacing: 2.5px; color: ${GOLD_DARK}; margin-bottom: 14px; }
        .ab-quotes p { margin: 0; font-size: 24px; line-height: 1.5; font-weight: 600; color: ${BLACK}; font-family: Georgia, "Times New Roman", serif; }

        @media (max-width: 980px) {
          .ab-row { grid-template-columns: 70px 1fr; }
          .ab-row p { grid-column: 2; }
          .ab-cols { grid-template-columns: 1fr 1fr; row-gap: 34px; }
          .ab-col:nth-child(3) { border-left: 0; padding-left: 0; }
          .ab-steps { grid-template-columns: 1fr; row-gap: 26px; }
          .ab-steps::before { top: 0; bottom: 0; left: 25px; right: auto; width: 2px; height: auto; }
          .ab-steps li { text-align: left; padding: 0 0 0 76px; }
          .ab-step-dot { position: absolute; left: 0; top: 0; }
          .ab-quotes { grid-template-columns: 1fr; gap: 44px; }
        }
        @media (max-width: 560px) {
          .ab-row { grid-template-columns: 1fr; gap: 8px; }
          .ab-row p { grid-column: auto; }
          .ab-cols { grid-template-columns: 1fr; }
          .ab-col, .ab-col:first-child { border-left: 0; padding-left: 0; border-top: 1px solid rgba(212,175,55,.35); padding-top: 22px; }
          .ab-col:first-child { border-top: 0; padding-top: 0; }
          .ab-quotes p { font-size: 20px; }
        }

        .about-hero-actions {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 14px;
          margin-top: 30px;
        }


        .about-btn {
          min-height: 48px;

          padding: 0 24px;

          border-radius: 8px;

          display: inline-flex;

          align-items: center;
          justify-content: center;

          text-decoration: none;

          font-size: 12px;
          font-weight: 800;

          transition: .25s ease;
        }


        .about-btn-gold {
          background: ${GOLD};
          color: #111;
        }


        .about-btn-gold:hover {
          background: #e6c454;
          transform: translateY(-2px);
        }


        .about-btn-light {
          border: 1px solid rgba(255,255,255,.28);
          color: #fff;
          background: rgba(255,255,255,.05);
        }


        .about-btn-light:hover {
          background: #fff;
          color: #111;
        }


        .hero-scroll-label {
          margin-top: 80px;

          color: rgba(255,255,255,.4);

          font-size: 9px;
          letter-spacing: 2px;
          font-weight: 800;
        }


        .hero-scroll-label span {
          color: ${GOLD};
          font-size: 15px;
          margin-left: 8px;
        }


        /* =====================================================
           STATS
        ===================================================== */

        .about-stats-wrap {
          position: relative;
          z-index: 5;

          margin-top: -55px;
        }


        .about-stats {
          display: grid;

          grid-template-columns: repeat(4,1fr);

          background: #fff;

          border: 1px solid #e7e4dc;

          border-radius: 18px;

          box-shadow: 0 18px 50px rgba(0,0,0,.08);

          overflow: hidden;
        }


        .about-stats div {
          padding: 27px 25px;

          border-right: 1px solid #eeeae1;
        }


        .about-stats div:last-child {
          border-right: 0;
        }


        .about-stats strong {
          display: block;

          font-size: 30px;
          font-weight: 900;

          color: ${BLACK};
        }


        .about-stats span {
          display: block;

          margin-top: 5px;

          color: #777;

          font-size: 11px;
          font-weight: 700;
        }


        /* =====================================================
           GENERAL SECTIONS
        ===================================================== */

        .about-section {
          padding: 56px 0;
        }


        .about-who,
        .about-leaders,
        .about-testimonials {
          background: #fff;
        }


        .about-values,
        .about-news {
          background: #f7f7f5;
        }


        /* =====================================================
           WHO WE ARE
        ===================================================== */

        .about-two-col {
          display: grid;

          grid-template-columns: .95fr 1.05fr;

          gap: 55px;

          align-items: center;
        }


        .about-real-image {
          height: 470px;

          position: relative;

          border-radius: 22px;

          overflow: hidden;

          background: #111;

          box-shadow: 0 24px 60px rgba(0,0,0,.12);
        }


        .about-real-image img {
          width: 100%;
          height: 100%;

          object-fit: cover;

          display: block;
        }


        .about-real-image:after {
          content: "";

          position: absolute;

          inset: 0;

          background:
            linear-gradient(
              to top,
              rgba(0,0,0,.58),
              transparent 55%
            );

          pointer-events: none;
        }


        .image-overlay-card {
          position: absolute;

          z-index: 2;

          left: 26px;
          bottom: 26px;

          color: #fff;
        }


        .image-overlay-card span {
          display: block;

          color: ${GOLD};

          font-size: 10px;

          letter-spacing: 2px;

          font-weight: 800;
        }


        .image-overlay-card strong {
          display: block;

          margin-top: 5px;

          font-size: 28px;

          font-weight: 900;
        }


        .image-overlay-card small {
          display: block;

          margin-top: 2px;

          color: rgba(255,255,255,.72);

          font-size: 11px;
        }


        .image-corner-number {
          position: absolute;

          z-index: 2;

          right: 24px;
          top: 20px;

          color: rgba(255,255,255,.75);

          font-size: 12px;

          font-weight: 900;

          letter-spacing: 2px;
        }


        .about-copy h2,
        .about-heading-center h2,
        .about-heading-row h2 {
          margin: 13px 0 18px;

          color: #111;

          font-size: 36px;

          line-height: 1.08;

          letter-spacing: -2px;

          font-weight: 900;
        }


        .about-copy h2 {
          max-width: 620px;
        }


        .about-copy p {
          max-width: 650px;

          margin: 0 0 15px;

          color: #626262;

          font-size: 14px;

          line-height: 1.9;
        }


        .about-points {
          display: grid;

          grid-template-columns: 1fr 1fr;

          gap: 13px 20px;

          margin-top: 28px;
        }


        .about-points div {
          color: #333;

          font-size: 12px;

          font-weight: 750;
        }


        .about-points b {
          color: ${GOLD_DARK};

          margin-right: 7px;
        }


        /* =====================================================
           HEADINGS
        ===================================================== */

        .about-heading-center {
          max-width: 760px;

          margin: 0 auto 32px;

          text-align: center;
        }


        .about-heading-center h2 {
          margin-bottom: 12px;
        }


        .about-heading-center h2 span,
        .about-heading-row h2 span {
          color: ${GOLD_DARK};
        }


        .about-heading-center p,
        .about-heading-row > p {
          margin: 0;

          color: #777;

          font-size: 13px;

          line-height: 1.75;
        }


        /* =====================================================
           VALUES
        ===================================================== */

        .values-grid {
          display: grid;

          grid-template-columns: repeat(3,1fr);

          gap: 16px;
        }


        .value-card {
          min-height: 205px;

          padding: 25px;

          border: 1px solid #e4e0d7;

          border-radius: 16px;

          background: #fff;

          transition: .25s ease;
        }


        .value-card:hover {
          transform: translateY(-5px);

          border-color: rgba(212,175,55,.65);

          box-shadow: 0 18px 40px rgba(0,0,0,.07);
        }


        .value-top {
          display: flex;

          align-items: center;

          justify-content: space-between;
        }


        .value-top span {
          color: ${GOLD_DARK};

          font-size: 11px;

          font-weight: 900;

          letter-spacing: 1px;
        }


        .value-top i {
          color: #c6c0b4;

          font-style: normal;

          font-size: 17px;
        }


        .value-card h3 {
          margin: 38px 0 8px;

          font-size: 19px;

          color: #111;
        }


        .value-card p + p { margin-top: 12px; }

        .value-card p {
          margin: 0;

          color: #777;

          font-size: 11.5px;

          line-height: 1.7;
        }


        /* =====================================================
           LEADERS
        ===================================================== */

        .about-heading-row {
          display: flex;

          align-items: end;

          justify-content: space-between;

          gap: 40px;

          margin-bottom: 32px;
        }


        .about-heading-row h2 {
          max-width: 720px;

          margin-bottom: 0;
        }


        .about-heading-row > p {
          max-width: 330px;

          padding-bottom: 4px;
        }


        .leaders-grid {
          display: grid;

          grid-template-columns: repeat(auto-fit, minmax(240px, 320px));
          justify-content: start;

          gap: 24px;
        }


        .leader-card {
          border: 1px solid #e5e1d9;

          border-radius: 18px;

          background: #fff;

          overflow: hidden;

          transition: .25s ease;
        }


        .leader-card:hover {
          transform: translateY(-5px);

          box-shadow: 0 20px 45px rgba(0,0,0,.08);
        }


        .leader-image-wrap { height: auto !important; aspect-ratio: 4 / 5; }
        .leader-image-wrap img { object-position: center top !important; }
        .leader-card:hover .leader-image-wrap img { transform: none !important; }

        .leader-image-wrap {
          height: 310px;

          position: relative;

          background: #e9e5dc;

          overflow: hidden;
        }


        .leader-image-wrap img {
          width: 100%;
          height: 100%;

          display: block;

          object-fit: cover;
          object-position: center top;

          filter: saturate(.88);

          transition: .4s ease;
        }


        .leader-card:hover .leader-image-wrap img {
          transform: scale(1.04);
        }


        .leader-image-wrap:after {
          content: "";

          position: absolute;

          inset: 0;

          background:
            linear-gradient(
              to top,
              rgba(0,0,0,.25),
              transparent 55%
            );

          pointer-events: none;
        }


        .leader-number {
          position: absolute;

          z-index: 2;

          right: 16px;
          top: 15px;

          color: #fff;

          font-size: 24px;

          font-weight: 900;

          text-shadow: 0 2px 10px rgba(0,0,0,.3);
        }


        .leader-content {
          padding: 21px 19px 23px;
        }


        .leader-role {
          color: ${GOLD_DARK};

          font-size: 9px;

          font-weight: 800;

          text-transform: uppercase;

          letter-spacing: 1.4px;
        }


        .leader-card h3 {
          margin: 7px 0 7px;

          font-size: 15px;

          color: #111;
        }


        .leader-card p {
          margin: 0;

          color: #777;

          font-size: 11px;

          line-height: 1.7;
        }


        /* =====================================================
           BLOG
        ===================================================== */

        .news-link {
          flex: 0 0 auto;

          color: #111;

          font-size: 11px;

          font-weight: 800;

          text-decoration: none;

          border-bottom: 1px solid ${GOLD};

          padding-bottom: 6px;
        }


        .news-link span {
          color: ${GOLD_DARK};

          margin-left: 6px;
        }


        .blog-grid {
          display: grid;

          grid-template-columns: repeat(3,1fr);

          gap: 18px;
        }


        .blog-card {
          background: #fff;

          border: 1px solid #e4e0d7;

          border-radius: 17px;

          overflow: hidden;

          transition: .25s ease;
        }


        .blog-card:hover {
          transform: translateY(-4px);

          box-shadow: 0 18px 42px rgba(0,0,0,.08);
        }


        .blog-image {
          height: 230px;

          position: relative;

          overflow: hidden;

          background: #ddd;
        }


        .blog-image img {
          width: 100%;
          height: 100%;

          object-fit: cover;

          display: block;

          transition: .4s ease;
        }


        .blog-card:hover .blog-image img {
          transform: scale(1.04);
        }


        .blog-image span {
          position: absolute;

          left: 15px;
          top: 15px;

          padding: 7px 9px;

          background: rgba(0,0,0,.72);

          color: ${GOLD};

          font-size: 8px;

          font-weight: 800;

          letter-spacing: 1px;
        }


        .blog-content {
          padding: 22px;
        }


        .blog-content small {
          color: ${GOLD_DARK};

          font-size: 9px;

          font-weight: 800;

          letter-spacing: 1.5px;
        }


        .blog-content h3 {
          margin: 11px 0 9px;

          color: #111;

          font-size: 18px;

          line-height: 1.3;
        }


        .blog-content p {
          margin: 0;

          color: #777;

          font-size: 11px;

          line-height: 1.7;
        }


        .blog-content a {
          display: inline-block;

          margin-top: 17px;

          color: #111;

          text-decoration: none;

          font-size: 10px;

          font-weight: 800;
        }


        .blog-content a span {
          color: ${GOLD_DARK};

          margin-left: 5px;
        }


        /* =====================================================
           OLD TESTIMONIAL CSS
           Kept for compatibility
        ===================================================== */

        .testimonial-grid {
          display: grid;

          grid-template-columns: repeat(3,1fr);

          gap: 16px;
        }


        .testimonial-card {
          position: relative;

          padding: 30px 25px 25px;

          border: 1px solid #e5e1d9;

          border-radius: 17px;

          background: #fff;

          transition: .25s ease;
        }


        .testimonial-card:hover {
          transform: translateY(-4px);

          box-shadow: 0 16px 38px rgba(0,0,0,.06);
        }


        .quote-mark {
          color: ${GOLD};

          font-family: Georgia,serif !important;

          font-size: 56px;

          line-height: .6;
        }


        .testimonial-card > p {
          margin: 20px 0 25px;

          color: #555;

          font-size: 12px;

          line-height: 1.85;
        }


        .testimonial-person {
          display: flex;

          align-items: center;

          gap: 11px;

          border-top: 1px solid #eee9df;

          padding-top: 17px;
        }


        .testimonial-initial {
          width: 38px;
          height: 38px;

          border-radius: 50%;

          display: grid;

          place-items: center;

          background: #111;

          color: ${GOLD};

          font-size: 13px;

          font-weight: 900;

          flex: 0 0 auto;
        }


        .testimonial-person strong {
          display: block;

          color: #111;

          font-size: 11px;
        }


        .testimonial-person span {
          display: block;

          margin-top: 3px;

          color: #888;

          font-size: 9px;
        }


        /* =====================================================
           CTA
        ===================================================== */

        .about-cta {
          padding: 42px 0;

          background: #0b0b0b;

          color: #fff;
        }


        .about-cta-inner {
          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 35px;
        }


        .about-cta .about-eyebrow.light {
          color: ${GOLD};
        }


        .about-cta h2 {
          margin: 10px 0 8px;

          font-size: 36px;

          line-height: 1.08;

          letter-spacing: -1.5px;
        }


        .about-cta p {
          margin: 0;

          color: rgba(255,255,255,.65);

          font-size: 13px;
        }


        /* =====================================================
           HOME STYLE TESTIMONIALS
        ===================================================== */

        .hw-testimonials-premium {
          background: #fff;
        }


        .hw-testimonial-heading {
          text-align: center;

          margin: 0 auto 26px;
        }


        .hw-testimonial-eyebrow {
          display: flex;

          align-items: center;

          justify-content: center;

          gap: 10px;

          margin-bottom: 10px;
        }


        .hw-testimonial-eyebrow span {
          width: 28px;

          height: 1px;

          background: #D4AF37;
        }


        .hw-testimonial-eyebrow strong {
          color: #9A7418;

          font-size: 9px;

          font-weight: 900;

          letter-spacing: 1.8px;
        }


        .hw-testimonial-heading h2 {
          margin: 0 0 9px;

          color: #111;

          font-size: 30px;

          line-height: 1.12;

          letter-spacing: -1.2px;

          font-weight: 900;
        }


        .hw-testimonial-heading p {
          margin: 0;

          color: #777;

          font-size: 12px;

          line-height: 1.7;
        }


        .hw-testimonial-grid {
          display: grid;

          grid-template-columns: repeat(4, minmax(0, 1fr));

          gap: 10px;
        }


        .hw-testimonial-card {
          min-width: 0;

          height: 190px;

          padding: 12px;

          border: 1px solid #e5e7eb;

          border-radius: 12px;

          background: #fff;

          box-shadow:
            0 3px 12px rgba(15,23,42,.05);

          display: flex;

          flex-direction: column;

          overflow: hidden;

          box-sizing: border-box;
        }


        .hw-testimonial-card:nth-child(1) {
          background: #fffaf1;
        }


        .hw-testimonial-card:nth-child(2) {
          background: #f5fbff;
        }


        .hw-testimonial-card:nth-child(3) {
          background: #fff7f8;
        }


        .hw-testimonial-card:nth-child(4) {
          background: #f4fbf6;
        }


        .hw-testimonial-top {
          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 8px;
        }


        .hw-review-icon {
          width: 28px;
          height: 28px;

          border-radius: 8px;

          display: grid;

          place-items: center;

          font-family: Georgia, serif !important;

          font-size: 22px;

          line-height: 1;

          flex: 0 0 auto;
        }


        .hw-google {
          display: flex;

          align-items: center;

          gap: 5px;

          color: #6b7280;

          font-size: 9px;

          font-weight: 800;
        }


        .google-g {
          font-size: 13px;

          font-weight: 900;
        }


        .hw-testimonial-stars {
          margin-top: 7px;

          color: #f59e0b;

          font-size: 11px;

          letter-spacing: 1px;

          line-height: 1;
        }


        .hw-testimonial-review {
          margin-top: 8px;

          color: #374151;

          font-size: 10px;

          line-height: 1.55;

          display: -webkit-box;

          -webkit-line-clamp: 4;

          -webkit-box-orient: vertical;

          overflow: hidden;

          flex: 1;
        }


        .hw-testimonial-user {
          display: flex;

          align-items: center;

          gap: 8px;

          margin-top: 8px;
        }


        .hw-testimonial-avatar {
          width: 29px;
          height: 29px;

          border-radius: 50%;

          display: grid;

          place-items: center;

          font-size: 9px;

          font-weight: 900;

          flex: 0 0 auto;
        }


        .hw-testimonial-user-info {
          min-width: 0;
        }


        .hw-testimonial-name {
          color: #111827;

          font-size: 10px;

          font-weight: 900;

          white-space: nowrap;

          overflow: hidden;

          text-overflow: ellipsis;
        }


        .hw-testimonial-verified {
          margin-top: 2px;

          color: #16a34a;

          font-size: 7px;

          font-weight: 900;

          letter-spacing: .7px;
        }


        /* =====================================================
           TABLET
        ===================================================== */

        @media (max-width: 1000px) {

          .about-hero h1 {
            font-size: 48px;
          }


          .about-two-col {
            gap: 40px;
          }


          .leaders-grid {
            grid-template-columns: repeat(2,1fr);
          }


          .leader-image-wrap {
            height: 340px;
          }

        }


        /* =====================================================
           MOBILE 760
        ===================================================== */

        @media (max-width: 760px) {

          .about-container {
            width: min(100% - 24px,1180px);
          }


          .about-hero {
            min-height: 390px;
          }


          .about-hero-inner {
            padding: 100px 18px 55px;
          }


          .about-hero h1 {
            font-size: 38px;

            line-height: 1.08;

            letter-spacing: -1px;
          }


          .about-hero p {
            font-size: 12px;

            line-height: 1.7;
          }


          .about-section {
            padding: 40px 0;
          }


          .about-two-col {
            grid-template-columns: 1fr;

            gap: 28px;
          }


          .about-real-image {
            height: 330px;

            border-radius: 19px;
          }


          .about-copy h2,
          .about-heading-center h2,
          .about-heading-row h2 {
            font-size: 32px;

            line-height: 1.1;

            letter-spacing: -1.2px;
          }


          .about-copy p {
            font-size: 12px;

            line-height: 1.75;
          }


          .about-points {
            grid-template-columns: 1fr;

            gap: 10px;
          }


          .values-grid {
            grid-template-columns: 1fr 1fr;

            gap: 10px;
          }


          .value-card {
            min-height: 190px;

            padding: 19px;
          }


          .value-card h3 {
            margin-top: 28px;

            font-size: 16px;
          }


          .value-card p {
            font-size: 10.5px;
          }


          .about-heading-row {
            align-items: flex-start;

            flex-direction: column;

            gap: 18px;

            margin-bottom: 28px;
          }


          .about-heading-row > p {
            max-width: 100%;
          }


          .leaders-grid {
            grid-template-columns: 1fr 1fr;

            gap: 10px;
          }


          .leader-image-wrap {
            height: 240px;
          }


          .leader-content {
            padding: 16px 14px 18px;
          }


          .leader-card h3 {
            font-size: 13px;
          }


          .leader-card p {
            font-size: 10px;
          }


          .blog-grid {
            grid-template-columns: 1fr;

            gap: 12px;
          }


          .blog-image {
            height: 220px;
          }


          .testimonial-grid {
            grid-template-columns: 1fr;

            gap: 12px;
          }


          .about-cta-inner {
            flex-direction: column;

            align-items: flex-start;
          }


          .about-cta .about-btn {
            width: 100%;
          }


          .hw-testimonial-grid {
            grid-template-columns: repeat(2,minmax(0,1fr));
          }


          .hw-testimonial-card {
            height: 150px;
          }


          .hw-testimonial-heading h2 {
            font-size: 27px;
          }

        }


        /* =====================================================
           MOBILE 520
        ===================================================== */

        @media (max-width: 520px) {

          .about-container {
            width: min(100% - 20px,1180px);
          }


          .about-hero {
            min-height: 390px;
          }


          .about-hero-inner {
            padding: 100px 16px 52px;
          }


          .about-kicker {
            font-size: 8px;

            letter-spacing: 1.5px;
          }


          .about-hero p {
            max-width: 100%;

            font-size: 12px;

            line-height: 1.7;
          }


          .about-section {
            padding: 34px 0;
          }


          .about-heading-center {
            margin-bottom: 26px;
          }


          .about-copy h2,
          .about-heading-center h2,
          .about-heading-row h2 {
            font-size: 30px;

            line-height: 1.1;

            letter-spacing: -1px;

            margin: 9px 0 13px;
          }


          .about-eyebrow {
            font-size: 8px;

            letter-spacing: 1.5px;
          }


          .about-real-image {
            height: 270px;

            border-radius: 17px;
          }


          .image-overlay-card {
            left: 17px;

            bottom: 17px;
          }


          .image-overlay-card strong {
            font-size: 21px;
          }


          .about-points {
            gap: 9px;

            margin-top: 20px;
          }


          .values-grid {
            gap: 8px;
          }


          .value-card {
            min-height: 165px;

            padding: 15px;

            border-radius: 12px;
          }


          .value-card h3 {
            margin-top: 23px;

            font-size: 14px;
          }


          .value-card p {
            font-size: 9.5px;

            line-height: 1.55;
          }


          .leaders-grid {
            gap: 8px;
          }


          .leader-image-wrap {
            height: 185px;
          }


          .leader-content {
            padding: 12px 10px 14px;
          }


          .leader-card h3 {
            font-size: 11.5px;
          }


          .leader-role {
            font-size: 7.5px;
          }


          .leader-card p {
            font-size: 9px;

            line-height: 1.55;
          }


          .blog-content {
            padding: 17px;
          }


          .testimonial-card {
            padding: 22px 18px 19px;
          }


          .about-cta {
            padding: 42px 0;
          }


          .hw-testimonial-grid {
            grid-template-columns: repeat(2,minmax(0,1fr));

            gap: 8px;
          }


          .hw-testimonial-card {
            height: 145px;

            padding: 10px;

            border-radius: 10px;
          }


          .hw-testimonial-heading h2 {
            font-size: 25px;
          }


          .hw-testimonial-heading p {
            font-size: 10px;
          }


          .hw-testimonial-review {
            font-size: 8.5px;

            line-height: 1.45;

            -webkit-line-clamp: 4;
          }


          .hw-testimonial-avatar {
            width: 25px;
            height: 25px;

            font-size: 8px;
          }


          .hw-testimonial-name {
            font-size: 8.5px;
          }


          .hw-testimonial-verified {
            font-size: 6.5px;
          }

        }


        /* =====================================================
           MOBILE 420
        ===================================================== */

        @media (max-width: 420px) {

          .about-hero h1 {
            font-size: 36px;

            letter-spacing: -.8px;
          }


          .about-real-image {
            height: 260px;
          }


          .values-grid,
          .leaders-grid {
            grid-template-columns: 1fr 1fr;
          }


          .leader-image-wrap {
            height: 180px;
          }


          .leader-content {
            padding: 12px 10px 14px;
          }


          .leader-card h3 {
            font-size: 11px;
          }


          .leader-role {
            font-size: 7px;
          }


          .leader-card p {
            font-size: 8.7px;

            line-height: 1.5;
          }

        }

      `}</style>

    </div>
  );
}