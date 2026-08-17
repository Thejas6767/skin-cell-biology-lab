import "../App.css";

function SkinBarrier() {
  return (
    <main className="research-detail-page">

      {/* HERO */}
      <section className="research-detail-hero">

        <div className="research-page-label">
          RESEARCH / 01
        </div>

        <h1>
          Skin Barrier
          <br />
          <em>Biology.</em>
        </h1>

        <p>
          Understanding the molecular mechanisms of skin barrier
          formation, including molecular pathways and intracellular
          organelles.
        </p>

      </section>


      {/* RESEARCH FOCUS */}
      <section className="research-detail-content">

        <div className="section-label">
          RESEARCH FOCUS
        </div>

        <div className="research-detail-grid">

          <div>
            <h2>
              Understanding
              <br />
              the skin's <em>barrier.</em>
            </h2>
          </div>

          <div>

            <p>
              Our research explores the molecular mechanisms
              involved in skin barrier formation.
            </p>

            <p>
              We focus on molecular pathways and intracellular
              organelles involved in the biology of the skin barrier.
            </p>

          </div>

        </div>

      </section>


      {/* BIG QUESTION */}
      <section className="research-detail-question">

        <span>OUR FOCUS</span>

        <h2>
          Exploring the
          <br />
          molecular pathways
          <br />
          behind <em>skin barrier</em>
          <br />
          formation.
        </h2>

      </section>

    </main>
  );
}

export default SkinBarrier;