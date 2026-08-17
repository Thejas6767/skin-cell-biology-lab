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

    </main>
  );
  
}

export default Research;