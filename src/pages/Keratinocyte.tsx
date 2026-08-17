import "../App.css";

function Keratinocyte() {
  return (
    <main className="research-detail-page">

      <section className="research-detail-hero">

        <div className="research-page-label">
          RESEARCH / 01
        </div>

        <h1>
          Keratinocyte
          <br />
          <em>Biology.</em>
        </h1>

        <p>
          Exploring how keratinocytes develop, communicate,
          and contribute to the formation of the skin barrier.
        </p>

      </section>


      <section className="research-detail-content">

        <div className="section-label">
          THE CELL
        </div>

        <div className="research-detail-grid">

          <div>
            <h2>
              The building blocks
              <br />
              of the <em>epidermis.</em>
            </h2>
          </div>

          <div>
            <p>
              Keratinocytes are the predominant cells of the
              epidermis. They undergo a carefully coordinated
              process of development and differentiation as they
              move through the layers of the skin.
            </p>

            <p>
              Understanding these cellular processes helps us
              investigate how the skin maintains its structure,
              communication, and protective barrier.
            </p>
          </div>

        </div>

      </section>


      <section className="research-detail-question">

        <span>OUR FOCUS</span>

        <h2>
          From a single cell
          <br />
          to a <em>protective barrier.</em>
        </h2>

      </section>

    </main>
  );
}

export default Keratinocyte;