import "./Join.css";

const positions = [
  {
    number: "01",
    title: "Project Assistant",
    description:
      "Opportunities for motivated researchers interested in gaining experience in experimental skin cell biology."
  },
  {
    number: "02",
    title: "JRF / Ph.D.",
    description:
      "Research opportunities for candidates interested in pursuing questions in cellular and molecular skin biology."
  },
  {
    number: "03",
    title: "Post-Doctoral Research",
    description:
      "Opportunities for researchers interested in developing independent research questions within the laboratory."
  }
];

function Join() {
  return (
    <main className="join-page">

      {/* HERO */}

      <section className="join-hero">

        <div className="join-label">
          SKIN CELL BIOLOGY LAB / JOIN US
        </div>

        <h1>
          Come explore
          <br />
          <em>with us.</em>
        </h1>

        <p>
          We welcome motivated researchers who are
          passionate about understanding fundamental
          questions in skin cell biology.
        </p>

      </section>


      {/* OPPORTUNITIES */}

      <section className="join-opportunities">

        <div className="join-index">
          01 / OPPORTUNITIES
        </div>

        <div className="join-content">

          <h2>
            Build the
            <br />
            <em>next discovery.</em>
          </h2>

          <p>
            We hire researchers across different stages
            of their scientific careers. Explore the
            opportunities below.
          </p>

          <div className="position-list">

            {positions.map((position) => (

              <article
                className="position"
                key={position.number}
              >

                <span>
                  {position.number}
                </span>

                <div>
                  <h3>
                    {position.title}
                  </h3>

                  <p>
                    {position.description}
                  </p>
                </div>

                <div className="position-arrow">
                  ↗
                </div>

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* WHAT WE LOOK FOR */}

      <section className="join-looking">

        <div className="join-index">
          02 / WHAT WE LOOK FOR
        </div>

        <div>

          <h2>
            Curiosity.
            <br />
            Persistence.
            <br />
            <em>Scientific thinking.</em>
          </h2>

          <p>
            We value researchers who are curious about
            biological questions, comfortable learning
            new approaches and excited to work
            collaboratively.
          </p>

        </div>

      </section>


      {/* APPLICATION */}

      <section className="application">

        <div className="join-index">
          03 / GET IN TOUCH
        </div>

        <div className="application-content">

          <h2>
            Interested in
            <br />
            <em>joining us?</em>
          </h2>

          <p>
            Send your CV and a brief description of your
            research interests to the laboratory.
          </p>

          <a
            href="mailto:smahanty@ggn.amity.edu"
            className="application-button"
          >
            Send Your Application →
          </a>

        </div>

      </section>


      {/* END */}

      <section className="join-end">

        <span>
          SKIN CELL BIOLOGY LAB
        </span>

        <h2>
          Great science begins
          <br />
          with <em>great questions.</em>
        </h2>

      </section>

    </main>
  );
}

export default Join;