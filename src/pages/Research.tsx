import { Helmet } from "react-helmet-async";
import "../App.css";
import cellImage from "../assets/cellular-research-transparent.png";
function Research() {
  return (
    
    <main className="research-page">
<Helmet>
  <title>Skin Cell Biology Research | Skin Cell Biology Lab</title>

  <meta
    name="description"
    content="Explore research from the Skin Cell Biology Lab focused on skin cells, molecular pathways, intracellular organelles, development, regeneration and disease."
  />

  <meta
    name="keywords"
    content="skin cell biology research, skin cells, molecular pathways, intracellular organelles, skin development, skin regeneration, disease research"
  />

  <link
    rel="canonical"
    href="https://sarmisthamahanty.in/research"
  />

  <meta
    property="og:title"
    content="Skin Cell Biology Research | Skin Cell Biology Lab"
  />

  <meta
    property="og:description"
    content="Explore research focused on skin cells, molecular pathways, intracellular organelles, development, regeneration and disease."
  />

  <meta
    property="og:type"
    content="website"
  />

  <meta
    property="og:url"
    content="https://sarmisthamahanty.in/research"
  />
</Helmet>
      {/* INTRO */}
      <section className="research-hero">

        <div className="research-page-label">
          OUR RESEARCH
        </div>

        <h1>
          Understanding
          <br />
          <em>skin biology.</em>
        </h1>

        <p>
          We explore the cellular mechanisms that shape the
          structure, function, and resilience of human skin.
        </p>
<div className="research-hero-visual">

  <div className="research-hero-image"></div>

  <span className="research-hero-image-label">
    SKIN / CELLULAR SCALE
  </span>

</div>
      </section>


      {/* RESEARCH AREAS */}
      <section className="research-areas">

        <div className="section-label">
          RESEARCH AREAS
        </div>

        <div className="research-area-grid">

          <article className="research-area-card">
  <span>01</span>

  <h2>
    Keratinocyte
    <br />
    Biology
  </h2>

  <p>
    Exploring how keratinocytes develop, communicate,
    and contribute to the formation of the skin barrier.
  </p>

  <a href="/research/keratinocyte">
    Explore →
  </a>
</article>


         <article className="research-area-card">
  <span>02</span>

  <h2>
    Cellular
    <br />
    Organelles
  </h2>

  <p>
    Investigating the specialized structures inside skin
    cells and how they work together to maintain cellular
    function.
  </p>

  <a href="/research/organelles">
    Explore →
  </a>
</article>


  <article className="research-area-card">
  <span>03</span>

  <h2>
    Skin Barrier
    <br />
    Function
  </h2>

  <p>
    Studying the cellular processes responsible for
    maintaining healthy and resilient skin.
  </p>

  <a href="/research/skin-barrier">
    Explore →
  </a>
</article>

        </div>

      </section>
<section className="research-visual cellular-research-section">
  <div className="research-visual-text">

    <div className="section-label">
      CELLULAR RESEARCH
    </div>

    <h2>
      Exploring skin
      <br />
      at the <em>cellular level.</em>
    </h2>

    <p>
      Our research looks deeper into the biology of skin,
      from individual cells and intracellular structures to
      the mechanisms that support healthy skin function.
    </p>

  </div>

  <div className="research-cell-visual">
    <img
      src={cellImage}
      alt="Cellular research illustration"
      className="research-page-cell-image"
    />
  </div>

</section>
{/* RESEARCH APPROACHES */}

<section className="research-approaches">

  <div className="section-label">
    RESEARCH APPROACHES
  </div>

  <div className="approaches-heading">
    <h2>
      How we study
      <br />
      <em>skin biology.</em>
    </h2>

    <p>
      We combine cellular models, molecular approaches, and
      advanced imaging to understand the mechanisms that
      shape healthy skin.
    </p>
  </div>

  <div className="approaches-grid">

    <article className="approach-card">
      <span>01</span>
      <h3>Primary Cells</h3>
      <p>
        Studying skin cells in controlled experimental
        systems to understand their behavior and function.
      </p>
    </article>

    <article className="approach-card">
      <span>02</span>
      <h3>Organoid Models</h3>
      <p>
        Using three-dimensional cellular models to explore
        tissue organization and skin development.
      </p>
    </article>

    <article className="approach-card">
      <span>03</span>
      <h3>Cell Biology</h3>
      <p>
        Investigating cellular structures, communication,
        and the processes that maintain skin function.
      </p>
    </article>

    <article className="approach-card">
      <span>04</span>
      <h3>High-End Microscopy</h3>
      <p>
        Visualizing cells and intracellular structures to
        reveal biological processes at high resolution.
      </p>
    </article>

  </div>

</section>
{/* QUESTIONS WE ASK */}

<section className="research-questions">

  <div className="section-label">
    QUESTIONS WE ASK
  </div>

  <div className="questions-intro">
    <h2>
      Looking beyond
      <br />
      the <em>surface.</em>
    </h2>

    <p>
      Our research is guided by questions about how skin cells
      communicate, organize themselves, and respond to changes
      in their environment.
    </p>
  </div>

  <div className="questions-list">

    <div className="question-item">
      <span>01</span>
      <h3>
        How do skin cells maintain
        <br />
        a functional barrier?
      </h3>
    </div>

    <div className="question-item">
      <span>02</span>
      <h3>
        How do intracellular organelles
        <br />
        support cellular function?
      </h3>
    </div>

    <div className="question-item">
      <span>03</span>
      <h3>
        How does skin respond to
        <br />
        cellular stress and damage?
      </h3>
    </div>

    <div className="question-item">
      <span>04</span>
      <h3>
        How do cells contribute to
        <br />
        skin regeneration?
      </h3>
    </div>

  </div>

</section>
{/* SCIENTIFIC VISUAL */}

<section className="research-science-visual">

  <div className="science-visual-bg"></div>

  <div className="science-visual-overlay"></div>

  <div className="science-visual-content">

    <span>04 / CELLULAR SCALE</span>

    <h2>
      Seeing biology
      <br />
      at the <em>cellular level.</em>
    </h2>

    <p>
      Microscopy allows us to move beyond what can be seen
      with the naked eye and examine the structures, dynamics,
      and organization of individual skin cells.
    </p>

    <div className="science-visual-meta">
      <span>CELLS</span>
      <span>STRUCTURE</span>
      <span>IMAGING</span>
    </div>

  </div>
<div className="science-image-credit">
  Image: Human keratinocytes · Wikimedia Commons · CC BY-SA 4.0
</div>
</section>
      {/* THE BIG QUESTION */}

<section className="research-statement">

  <div className="research-statement-header">
    <span>THE BIG QUESTION</span>

    <div className="research-statement-line"></div>
  </div>

  <div className="research-statement-grid">

    <div className="research-statement-question">

      <h2>
        How do tiny cellular
        <br />
        <em>systems</em> create
        <br />
        healthy skin?
      </h2>

    </div>

    <div className="research-statement-description">

      <p>
        By studying cells at the organelle level, we can better
        understand the mechanisms that maintain skin structure,
        communication, and function.
      </p>

    </div>

  </div>

</section>
{/* RESEARCH CTA */}

<section className="research-final-cta">

  <span>CONTINUE EXPLORING</span>

  <h2>
    Meet the
    <br />
    <em>lab.</em>
  </h2>

  <p>
    Discover the people, ideas, and approaches behind
    our research in skin cell biology.
  </p>

  <a href="/lab" className="research-cta-button">
    EXPLORE THE LAB →
  </a>

</section>
    </main>
  );
  
}

export default Research;