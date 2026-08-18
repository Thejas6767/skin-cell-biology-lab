import { Helmet } from "react-helmet-async";
import "../App.css";
import heroImage from "../assets/skin-cell.png";
import { useEffect, useRef, useState } from "react";
function Home() {
    const researchRef = useRef<HTMLElement | null>(null);
  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  useEffect(() => {
    const section = researchRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("research-visible");
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    
    <div className="app">
<Helmet>
  <title>Skin Cell Biology Lab | Research in Skin Cell Biology</title>

  <meta
    name="description"
    content="Skin Cell Biology Lab — research into skin cell biology, molecular pathways, intracellular organelles, skin development, regeneration and disease."
  />

  <meta
    name="keywords"
    content="skin cell biology, skin biology, cell biology research, molecular biology, skin development, skin regeneration"
  />

  <link
    rel="canonical"
    href="https://sarmisthamahanty.in/"
  />

  <meta
    property="og:title"
    content="Skin Cell Biology Lab | Research in Skin Cell Biology"
  />

  <meta
    property="og:description"
    content="Research into skin cell biology, molecular pathways, intracellular organelles, skin development, regeneration and disease."
  />

  <meta
    property="og:type"
    content="website"
  />

  <meta
    property="og:url"
    content="https://sarmisthamahanty.in/"
  />
</Helmet>
     
      {/* HERO */}

      <section className="hero">

        <div className="hero-content">

          <div className="hero-label">
            SKIN CELL BIOLOGY LAB
          </div>


          <h1>

            Exploring the
            <br />

            <span>mysteries of skin cells</span>

            <br />

            and their organelles.

          </h1>


          <p>

            How do humans thrive without becoming dehydrated?
            How do we maintain our health despite being exposed
            to trillions of germs every moment?

          </p>


          <div className="hero-buttons">

           <a href="/research" className="btn btn-primary">
  Explore Our Research →
</a>

          <a
              href="#join"
              className="btn btn-outline"
            >
              Join Our Lab
            </a>

          </div>

        </div>


        {/* CELL VISUAL */}

        <div className="cell-container">

  <img
  src={heroImage}
  alt="Skin cell with cellular organelles"
  className="hero-cell-image"
  style={{
    width: "750px",
    height: "auto"
  }}
/>

</div>


        <div className="scroll-text">
  <span>SCROLL TO EXPLORE</span>
  <div className="scroll-line"></div>
</div>

      </section>


      {/* QUESTIONS */}

<section className="questions">

        <div className="section-label">
          01 / THE QUESTIONS
        </div>


        <div className="questions-content">

          <h2>

            The skin is a remarkable
            <br />

            <em>biological system.</em>

          </h2>


          <p>

            What keeps our body temperature stable,
            regardless of environmental changes?

            What allows us to perceive sensations
            like touch?

            How does our skin possess the remarkable
            ability to heal after injuries and accidents?

          </p>

        </div>

      </section>


      {/* RESEARCH */}

      <section
  ref={researchRef}
  className="research research-reveal"
  id="research"
>

        <div className="section-label">
          02 / RESEARCH
        </div>


        <div className="research-heading research-stagger">

          <h2>

            Research
            <br />

            <em>Areas</em>

          </h2>


          <p>

            Our research focuses on understanding the
            cellular and molecular mechanisms involved
            in skin barrier development, immunity,
            regeneration and disease.

          </p>

        </div>


        <div className="research-grid">


          {/* RESEARCH 01 */}

          <article className="research-card research-stagger">

            <div className="research-number">
              01
            </div>


            <div className="research-icon">
              ◉
            </div>


            <h3>

              Skin Barrier
              <br />

              Development

            </h3>


            <p>

              Studying the molecular mechanisms of
              skin barrier formation, detailing molecular
              pathways and intracellular organelles
              involved.

            </p>


          

          </article>


          {/* RESEARCH 02 */}

          <article className="research-card research-stagger">

            <div className="research-number">
              02
            </div>


            <div className="research-icon">
              ◌
            </div>


            <h3>

              Regulation of
              <br />

              Skin Immunity

            </h3>


            <p>

              Studying the mechanisms of skin immunity
              through intercellular communication and
              appropriate disease models.

            </p>


      
          </article>


          {/* RESEARCH 03 */}

          <article className="research-card research-stagger">

            <div className="research-number">
              03
            </div>


            <div className="research-icon">
              ◎
            </div>


            <h3>

              Skin Regeneration
              <br />

              & Disease

            </h3>


            <p>

              Using laboratory-generated disease models
              to study intracellular organelles, immunity
              and associated molecular pathways.

            </p>


      

          </article>


        </div>

      </section>


      {/* SCIENCE STATEMENT */}

      <section className="science">

        <div className="science-number">
          03
        </div>


        <h2>

          From the smallest
          <br />

          <em>organelle</em>

          <br />

          to the living barrier.

        </h2>


        <p>

          We seek to understand the mysteries of
          skin cells and their organelles using
          primary cells, organoid models, cell biology
          approaches and high-end microscopy.

        </p>

      </section>


      {/* JOIN */}

      <section
        className="join"
        id="join"
      >

        <div className="section-label">
          04 / JOIN THE LAB
        </div>


        <div className="join-content">

          <h2>

            Explore Skin Cell
            <br />

            <em>Biology With Us.</em>

          </h2>


          <p>

            We will hire for all levels:
            Project Assistants, JRFs/Ph.D.,
            and Post-Doctoral positions.

          </p>


          <a
            href="/join"
            className="btn btn-primary"
          >

            Learn More →

          </a>

        </div>

      </section>


      {/* CONTACT */}

      <section
        className="contact"
        id="contact"
      >

        <div className="section-label">
          05 / CONTACT
        </div>


        <h2>

          Let's explore
          <br />

          <em>skin biology together.</em>

        </h2>


       <div className="contact-grid">

  <div className="contact-info">

    <div>
      <span>EMAIL</span>

      <a href="mailto:smahanty@ggn.amity.edu">
        smahanty@ggn.amity.edu
      </a>
    </div>

    <div>
      <span>ADDRESS</span>

      <p>
        Room-211, 2nd Floor, A-Block
        <br />
        Amity Institute of Biotechnology
        <br />
        Amity University, Gurgaon
        <br />
        PIN-122413
        <br />
        Haryana, India
      </p>
    </div>

  </div>


  <div className="contact-form">

    <div className="form-field">
      <label>Name</label>
      <input
  type="text"
  placeholder="Your name"
  value={name}
  onChange={(e) => setName(e.target.value)}
/>
    </div>

    <div className="form-field">
      <label>Email</label>
      <input
  type="email"
  placeholder="Your email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
    </div>

    <div className="form-field">
      <label>Message</label>
     <textarea
  rows={6}
  placeholder="What would you like to say?"
  value={message}
  onChange={(e) => setMessage(e.target.value)}
></textarea>
    </div>

    <button
  type="button"
  className="contact-submit"
  onClick={() => {
    const subject = `Website Contact - ${name}`;

    const body = `Name: ${name}

Email: ${email}

Message:
${message}`;

    window.location.href =
      `mailto:smahanty@ggn.amity.edu?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }}
>
  Send Message →
</button>

  </div>

</div>

      </section>


      {/* FOOTER */}

      <footer>

        <div>
          SKIN CELL BIOLOGY LAB
        </div>


        <p>

          Exploring the mysteries of skin cells
          and their organelles.

        </p>


        <span>
          © 2026
        </span>

      </footer>

    </div>
  );
}

export default Home;