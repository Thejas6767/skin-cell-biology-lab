import "./Publications.css";
import publication2019 from "../assets/publication-2019.png";
import publication2024 from "../assets/publication-2024.png";
import publication2021 from "../assets/publication-2021.png";
import { Helmet } from "react-helmet-async";
const publications = [
  {
    year: "2025",
    title:
      "Skin Lamellar Bodies: a Unique Set of Lysosome-Related Organelles",
    journal:
      "Frontiers in Cell and Developmental Biology",
  },

  {
    year: "2024",
    title:
      "Biogenesis of specialized lysosomes in differentiated keratinocytes relies on close apposition with the Golgi apparatus",
    journal:
      "Cell Death & Disease",
  },

  {
    year: "2021",
    title:
      "Epidermal Lamellar Body Biogenesis: Insight into the Roles of Golgi and Lysosomes",
    journal:
      "Frontiers in Cell and Developmental Biology",
  },

  {
    year: "2019",
    title:
      "Keratinocyte differentiation promotes ER stress-dependent lysosome biogenesis",
    journal:
      "Cell Death & Disease",
  },

  {
    year: "2018",
    title:
      "Rab4A organizes endosomal domains for sorting cargo to lysosome-related organelles",
    journal:
      "Scientific Reports",
  },

  {
    year: "2017",
    title:
      "Aqueous humor tyrosinase activity is indicative of iris melanocyte toxicity",
    journal:
      "Experimental Eye Research",
  },

  {
    year: "2016",
    title:
      "SNAREs in the maturation and function of lysosome-related organelles",
    journal:
      "Biochimica et Biophysica Acta",
  },

  {
    year: "2016",
    title:
      "Rab9A is required for delivery of cargo from recycling endosomes to melanosomes",
    journal:
      "Traffic",
  },
];


function Publications() {

  return (

    <main className="publications-page">

<Helmet>
  <title>Publications | Skin Cell Biology Lab</title>

  <meta
    name="description"
    content="Explore scientific publications from the Skin Cell Biology Lab covering skin cell biology, molecular mechanisms, intracellular organelles, development, regeneration and disease."
  />

  <meta
    name="keywords"
    content="skin cell biology publications, scientific publications, cell biology research, molecular biology, skin research, research papers"
  />

  <link
    rel="canonical"
    href="https://sarmisthamahanty.in/publications"
  />

  <meta
    property="og:title"
    content="Publications | Skin Cell Biology Lab"
  />

  <meta
    property="og:description"
    content="Explore scientific publications from the Skin Cell Biology Lab."
  />

  <meta
    property="og:type"
    content="website"
  />

  <meta
    property="og:url"
    content="https://sarmisthamahanty.in/publications"
  />
</Helmet>
      {/* HERO */}

      <section className="publications-hero">

        <div className="publications-label">
          SKIN CELL BIOLOGY LAB / PUBLICATIONS
        </div>


        <h1>

          Research
          <br />

          <em>through the years.</em>

        </h1>


        <p>

          Exploring cellular mechanisms, organelles,
          skin barrier biology and the molecular pathways
          that shape skin function.

        </p>

      </section>
{/* FEATURED RESEARCH VISUAL */}

<section className="publication-feature">

  <div className="publication-feature-image">
    <img
      src={publication2019}
      alt="ER stress dependent biogenesis of lysosomes during skin keratinocyte differentiation"
    />
  </div>

  <div className="publication-feature-info">

    <span>FEATURED RESEARCH / 2019</span>

    <h2>
      ER Stress dependent biogenesis
      <br />
      of lysosomes during skin
      <br />
      <em>keratinocyte differentiation.</em>
    </h2>

    <p>
      Mahanty et al., 2019
    </p>

  </div>

</section>
{/* FEATURED RESEARCH / 2024 */}

<section className="publication-feature publication-feature-reverse">

  <div className="publication-feature-info">

    <span>FEATURED RESEARCH / 2024</span>

    <h2>
      Biogenesis of specialized lysosomes
      <br />
      in differentiated keratinocytes
      <br />
      <em>relies on close apposition with the Golgi apparatus.</em>
    </h2>

    <p>
      Mahanty et al., 2024
    </p>

  </div>

  <div className="publication-feature-image">
    <img
      src={publication2024}
      alt="Biogenesis of specialized lysosomes in differentiated keratinocytes"
    />
  </div>

</section>
{/* FEATURED RESEARCH / 2021 */}

<section className="publication-feature">

  <div className="publication-feature-image">
    <img
      src={publication2021}
      alt="Hypothetical models of skin lamellar body biogenesis"
    />
  </div>

  <div className="publication-feature-info">

    <span>FEATURED RESEARCH / 2021</span>

    <h2>
      Epidermal Lamellar Body Biogenesis:
      <br />
      Insight into the Roles of
      <br />
      <em>Golgi and Lysosomes.</em>
    </h2>

    <p>
      Mahanty et al., 2021
    </p>

  </div>

</section>

      {/* PUBLICATIONS */}

      <section className="publication-list">

        <div className="publication-heading">

          <span>
            PUBLICATION
          </span>

          <span>
            JOURNAL
          </span>

        </div>


        {publications.map((publication, index) => (

          <article
            className="publication-row"
            key={`${publication.year}-${index}`}
          >

            <div className="publication-year">

              {publication.year}

            </div>


            <div className="publication-info">

              <h2>

                {publication.title}

              </h2>


              <p>

                {publication.journal}

              </p>

            </div>

          </article>

        ))}

      </section>


      {/* END */}

      <section className="publications-end">

        <span>
          RESEARCH / PUBLICATIONS
        </span>

        <h2>

          Questions become
          <br />

          <em>discoveries.</em>

        </h2>

      </section>


    </main>

  );

}


export default Publications;