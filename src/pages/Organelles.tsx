import "../App.css";

function Organelles() {
  return (
    <main className="research-detail-page">

      {/* HERO */}
      <section className="research-detail-hero">

        <div className="research-page-label">
          RESEARCH / 02
        </div>

        <h1>
          Cellular
          <br />
          <em>Organelles.</em>
        </h1>

        <p>
          Investigating the specialized structures inside skin
          cells and how they work together to maintain cellular
          function and healthy skin.
        </p>

      </section>


      {/* ORGANELLES */}
      <section className="research-detail-content">

        <div className="section-label">
          INSIDE THE CELL
        </div>

        <div className="research-detail-grid">

          <div>
            <h2>
              A world of
              <br />
              <em>tiny systems.</em>
            </h2>
          </div>

          <div>

            <p>
              Every skin cell contains specialized structures
              called organelles. Each performs a specific role,
              but their activities are closely connected.
            </p>

            <p>
              The nucleus stores genetic information, mitochondria
              provide energy, the endoplasmic reticulum helps
              produce proteins, and the Golgi apparatus processes
              and transports cellular materials.
            </p>

            <p>
              Lysosomes, vesicles, and other structures help
              maintain the internal organization of the cell.
            </p>

          </div>

        </div>

      </section>


      {/* ORGANELLE LIST */}
      <section className="organelle-showcase">

        <div className="section-label">
          KEY STRUCTURES
        </div>

        <div className="organelle-list">

          <div className="organelle-item">
            <span>01</span>
            <h3>Nucleus</h3>
            <p>Genetic control center of the cell.</p>
          </div>

          <div className="organelle-item">
            <span>02</span>
            <h3>Mitochondria</h3>
            <p>Major sites of cellular energy production.</p>
          </div>

          <div className="organelle-item">
            <span>03</span>
            <h3>Endoplasmic Reticulum</h3>
            <p>Supports protein and lipid production.</p>
          </div>

          <div className="organelle-item">
            <span>04</span>
            <h3>Golgi Apparatus</h3>
            <p>Modifies, sorts, and packages cellular materials.</p>
          </div>

          <div className="organelle-item">
            <span>05</span>
            <h3>Lysosomes</h3>
            <p>Help break down and recycle cellular components.</p>
          </div>

        </div>

      </section>


      {/* BIG QUESTION */}
      <section className="research-detail-question">

        <span>OUR FOCUS</span>

        <h2>
          When tiny systems
          <br />
          work together,
          <br />
          <em>cells come alive.</em>
        </h2>

      </section>

    </main>
  );
}

export default Organelles;