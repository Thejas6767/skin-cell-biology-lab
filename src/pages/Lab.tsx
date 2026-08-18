import { useEffect, useState } from "react";
import "./Lab.css";
import tissueImage from "../assets/approach/tissue.jpg";
import cellImage from "../assets/approach/cell.jpg";
import organelleImage from "../assets/approach/organelle.jpg";
import moleculeImage from "../assets/approach/molecule.jpg";
import { Helmet } from "react-helmet-async";
interface LabMember {
  id: number;
  name: string;
  position: string;
  description: string;
  image: string;
}

const labValues = [
  {
    number: "01",
    title: "Curiosity",
    text:
      "We ask fundamental questions about how skin cells function, communicate and adapt."
  },

  {
    number: "02",
    title: "Collaboration",
    text:
      "Complex biological questions require diverse perspectives and interdisciplinary approaches."
  },

  {
    number: "03",
    title: "Precision",
    text:
      "We combine cell biology, molecular approaches, imaging and model systems to understand biology at multiple scales."
  },

  {
    number: "04",
    title: "Discovery",
    text:
      "Our goal is to uncover mechanisms that advance our understanding of skin biology and disease."
  }
];
const initialMembers: LabMember[] = [];

function Lab() {
  const [activeResearch, setActiveResearch] = useState<number | null>(null);

  const [members] = useState<LabMember[]>(() => {
    const savedMembers = localStorage.getItem("labMembers");

    if (savedMembers) {
      return JSON.parse(savedMembers) as LabMember[];
    }

    return initialMembers;
  });

const [showTopButton, setShowTopButton] = useState(false);

useEffect(() => {
  const handleScroll = () => {
    setShowTopButton(window.scrollY > 500);
  };

  window.addEventListener("scroll", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);
  return (
    
    <main className="lab-page">

<Helmet>
  <title>Our Lab & Team | Skin Cell Biology Lab</title>

  <meta
    name="description"
    content="Learn about the Skin Cell Biology Lab, our research environment, team, scientific values and approach to understanding skin cell biology."
  />

  <meta
    name="keywords"
    content="skin cell biology lab, skin biology laboratory, cell biology research, research team, molecular biology, skin research"
  />

  <link
    rel="canonical"
    href="https://sarmisthamahanty.in/lab"
  />

  <meta
    property="og:title"
    content="Our Lab & Team | Skin Cell Biology Lab"
  />

  <meta
    property="og:description"
    content="Learn about our laboratory, research team, scientific values and approach to skin cell biology."
  />

  <meta
    property="og:type"
    content="website"
  />

  <meta
    property="og:url"
    content="https://sarmisthamahanty.in/lab"
  />
</Helmet>
      {/* HERO */}

      <section className="lab-hero">

        <div className="lab-label">
          SKIN CELL BIOLOGY LAB / THE LAB
        </div>


        <h1>

          Where curiosity
          <br />

          becomes <em>discovery.</em>

        </h1>


        <p>

          A research environment dedicated to understanding
          the cellular and molecular mechanisms that shape
          skin biology.

        </p>
<div className="lab-hero-visual">
  <div className="lab-hero-image"></div>
</div>
      </section>


     {/* LAB INTRO */}

<section className="lab-intro">

  <div className="lab-intro-visual">
    <img
      src={tissueImage}
      alt="Human skin tissue under microscopy"
    />
  </div>

  <div className="lab-intro-content">

    <div className="lab-index">
      01 / OUR LAB
    </div>

    <h2>
      Studying life
      <br />
      at the <em>cellular scale.</em>
    </h2>

    <p>
      Our laboratory investigates how skin cells develop,
      communicate and organize themselves to create a
      functional biological barrier.
    </p>

    <p>
      We are particularly interested in the role of
      intracellular organelles and molecular pathways
      during skin development, regeneration and disease.
    </p>

  </div>

</section>

{/* LAB MEMBERS */}

<section className="lab-members">

  <div className="lab-index">
    02 / LAB MEMBERS
  </div>

  <div className="lab-members-header">

    <div>
      <h2>
        Meet the
        <br />
        <em>team.</em>
      </h2>

      <p>
        Our lab brings together researchers with a shared
        interest in understanding skin cell biology.
      </p>
    </div>

  </div>

  {members.length === 0 ? (

    <div className="members-empty">
      <p>No lab members have been added yet.</p>

      <span>
        Please check back soon for our lab members.
      </span>
    </div>

  ) : (

    <div className="members-grid">

      {members.map((member) => (

        <article
          className="member-card"
          key={member.id}
        >

          <div className="member-image">

            {member.image ? (
              <img
                src={member.image}
                alt={member.name}
              />
            ) : (
              <div className="member-placeholder">
                PHOTO
              </div>
            )}

          </div>

          <div className="member-info">

            <span>
              {member.position}
            </span>

            <h3>
              {member.name}
            </h3>

            <p>
              {member.description}
            </p>

          </div>

        </article>

      ))}

    </div>
  )}
</section>
      {/* VALUES */}

      <section className="lab-values">

        <div className="lab-index">
          03 / HOW WE WORK
        </div>


        <div className="values-grid">

          {labValues.map((value) => (

            <article
              className="value-card"
              key={value.number}
            >

              <span>
                {value.number}
              </span>


              <h3>
                {value.title}
              </h3>


              <p>
                {value.text}
              </p>

            </article>

          ))}

        </div>
<div className="lab-values-visual">
  <img
    src={cellImage}
    alt="Human skin cells under microscopy"
  />

  <div className="lab-values-visual-caption">
    <span>CELLULAR SCALE</span>
    <p>
      Understanding biology through observation,
      experimentation and discovery.
    </p>
  </div>
</div>
      </section>


      {/* SCIENCE AT DIFFERENT SCALES */}

      <section className="lab-scales">

        <div className="lab-index">
          04 / OUR APPROACH
        </div>


        <h2>

          From the
          <br />

          <em>molecular</em>

          <br />

          to the cellular.

        </h2>

        <div className="scale-line">

          {/* MOLECULE */}
          <div className="scale-item">

            <span>01</span>

            <strong>MOLECULE</strong>

            <p>Molecular pathways</p>

<div className="scale-detail">

  <img
    src={moleculeImage}
    alt="Molecular biology visualization"
  />

  <h3>Molecular pathways</h3>

  <p>
    Explore the molecular signals and pathways
    that regulate skin-cell behaviour and identity.
  </p>

</div>

          </div>


          {/* ORGANELLE */}
          <div className="scale-item">

            <span>02</span>

            <strong>ORGANELLE</strong>

            <p>Intracellular organization</p>
            <div className="scale-detail">

         <img
         src={organelleImage}
    alt="Cell organelles under microscopy"
  />

  <h3>Intracellular organization</h3>

  <p>
    Understand how organelles organize within
    cells and coordinate essential biological functions.
  </p>

</div>

          </div>


          {/* CELL */}
          <div className="scale-item">

            <span>03</span>

            <strong>CELL</strong>

            <p>Cellular behaviour</p>

<div className="scale-detail">

  <img
    src={cellImage}
    alt="Human skin cells under microscopy"
  />

  <h3>Cellular behaviour</h3>

  <p>
    Study how skin cells communicate, migrate,
    differentiate and respond to their environment.
  </p>

</div>

          </div>


          {/* TISSUE */}
          <div className="scale-item">

            <span>04</span>

            <strong>TISSUE</strong>

            <p>Skin barrier function</p>

<div className="scale-detail">

  <img
    src={tissueImage}
    alt="Human skin tissue under microscopy"
  />

  <h3>Skin barrier function</h3>

  <p>
    Connect cellular behaviour to tissue organization
    and the formation of a functional skin barrier.
  </p>

</div>

          </div>

        </div>

      </section>
      
      {/* OPPORTUNITIES */}
    {/* RESEARCH AREAS */}

<section className="lab-research">

  <div className="lab-index">
    05 / RESEARCH AREAS
  </div>

  <div className="research-heading">

    <h2>
      What we
      <br />
      <em>investigate.</em>
    </h2>

    <p>
      Our research explores how skin cells communicate,
      adapt and organize to maintain healthy tissue.
    </p>

  </div>

  <div className="research-grid">

    {/* CARD 1 */}

    <article
  className={`research-card research-card-1 ${
    activeResearch === 1 ? "active" : ""
  }`}
      onClick={() =>
        setActiveResearch(
          activeResearch === 1 ? null : 1
        )
      }
     
    >

      <span>01</span>

      <h3>Cell Signalling</h3>

      <p>
        Understanding the molecular signals that control
        skin-cell behaviour and communication.
      </p>

      {activeResearch === 1 && (
        <div className="research-more">

        

          <p>
            Explore how signalling pathways influence
            communication between skin cells and regulate
            their behaviour.
          </p>

        </div>
      )}

    </article>


    {/* CARD 2 */}

    <article
      className={`research-card research-card-2 ${
  activeResearch === 2 ? "active" : ""
}`}
      onClick={() =>
        setActiveResearch(
          activeResearch === 2 ? null : 2
        )
      }
    >

      <span>02</span>

      <h3>Cellular Identity</h3>

      <p>
        Investigating how skin cells maintain their identity
        and respond to changes in their environment.
      </p>

      {activeResearch === 2 && (
        <div className="research-more">

         

          <p>
            Explore how skin cells maintain their identity
            and adapt to changes in their environment.
          </p>

        </div>
      )}

    </article>


    {/* CARD 3 */}

    <article
  className={`research-card research-card-3 ${
    activeResearch === 3 ? "active" : ""
  }`}
      onClick={() =>
        setActiveResearch(
          activeResearch === 3 ? null : 3
        )
      }
    >

      <span>03</span>

      <h3>Tissue Organization</h3>

      <p>
        Exploring how individual cells organize into
        functional skin tissue and maintain the barrier.
      </p>

      {activeResearch === 3 && (
        <div className="research-more">

         
          <p>
            Explore how individual skin cells work together
            to form organized and functional tissue.
          </p>

        </div>
      )}

    </article>


    {/* CARD 4 */}

   <article
  className={`research-card research-card-4 ${
    activeResearch === 4 ? "active" : ""
  }`}
      onClick={() =>
        setActiveResearch(
          activeResearch === 4 ? null : 4
        )
      }
    >

      <span>04</span>

      <h3>Skin Regeneration</h3>

      <p>
        Studying cellular processes involved in tissue
        maintenance, repair and regeneration.
      </p>

      {activeResearch === 4 && (
        <div className="research-more">

        

          <p>
            Explore the cellular processes that contribute
            to tissue maintenance, repair and regeneration.
          </p>

        </div>
      )}

    </article>

  </div>

</section>

      <section className="lab-opportunities">

        <div className="lab-index">
          05 / OPPORTUNITIES
        </div>


        <div className="opportunity-content">

          <h2>

            Build the future
            <br />

            of <em>skin biology.</em>

          </h2>


          <p>

            We welcome motivated researchers who are
            interested in understanding fundamental
            questions in skin cell biology.

          </p>


          <a
            href="/#join"
            className="lab-button"
          >

            Explore Opportunities →

          </a>

        </div>

      </section>


      {/* END */}

      <section id="join" className="lab-end">
<div className="lab-end-decoration">
  <span>07</span>
</div>
        <span>
          SKIN CELL BIOLOGY LAB
        </span>


        <h2>

          Science begins
          <br />

          with a <em>question.</em>

        </h2>

      </section>
      {showTopButton && (
  <button
    className="lab-back-top"
    onClick={() =>
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })
    }
    aria-label="Back to top"
  >
    ↑
  </button>
)}
    </main>

  );

}


export default Lab;