import "./Memories.css";
import { Helmet } from "react-helmet-async";
import insdbImage1 from "../assets/memories/1.png";
import insdbImage2 from "../assets/memories/2.png";
import emboImage from "../assets/memories/3.png";
import emboImage2 from "../assets/memories/4.png";
import aibImage1 from "../assets/memories/5.png";
import aibImage2 from "../assets/memories/6.png";
import govindanImage from "../assets/memories/7.png";
import nagarajaImage from "../assets/memories/8.png";
import colleaguesImage from "../assets/memories/9.png";
import espcrImage from "../assets/memories/10.jpg";
import bilbaoImage from "../assets/memories/11.png";
import gordonImage from "../assets/memories/12.png";
import electronMicroscopyImage from "../assets/memories/13.jpg";
import newBeginningImage from "../assets/memories/14.png";
const memories = [
  {
    title: "InSDB-ISD Joint Meeting",
    date: "December 2025",
    description:
      "Delivered a talk at the InSDB-ISD joint meeting held at IISER Berhampur, Orissa.",
    images: [insdbImage1, insdbImage2],
  },
  {
    title: "EMBO Lab Leadership Course",
    date: "September – October",
    description:
      "Participated in the EMBO Lab Leadership Course held at THSTI, Faridabad.",
    images: [emboImage, emboImage2],
  },
  {
    title: "AIB@15 Conference",
    date: "September 2025",
    description:
      "Organizer and invited speaker at AIB@15, the Conference on Biotechnology Education and Research: Inspiring the Scientists of Tomorrow, at Amity University, Gurugram.",
images: [aibImage1, aibImage2],
  },
  {
    title: "Institut Curie, Paris",
    date: "Paris",
    description:
      "A day with Professor Govindan Rangarajan at the Institut Curie in Paris, discussing the working structure, collaborations, infrastructure and internal regulations.",
image: govindanImage,
  },
  {
    title: "Meeting with Prof. V. Nagaraja",
    date: "Paris",
    description:
      "A meeting with Prof. V. Nagaraja in Paris, discussing challenges in academia and securing a permanent academic position.",
image: nagarajaImage,
  },
  {
    title: "Colleagues at Institut Curie",
    date: "November 2021 – August 2023",
    description:
      "A memorable lunch party with colleagues at Institut Curie.",
    image: colleaguesImage,
  },
  {
    title: "ESPCR Meeting",
    date: "June 2023",
    description:
      "Free time with mentors and colleagues during the ESPCR meeting in Bilbao, Spain.",
image: espcrImage,
  },
  {
    title: "Local Travel in Bilbao",
    date: "Bilbao, Spain",
    description:
      "Exploring the locality and spending time with colleagues in Bilbao, Spain.",
    image: bilbaoImage,
  },
  {
    title: "Gordon Research Conference",
    date: "2024",
    description:
      "Gordon Research Conference held at Andover, USA.",
    image: gordonImage,
  },
  {
    title: "Electron Microscopy",
    date: "Laboratory Work",
    description:
      "Sectioning cells for Electron Microscopy analysis.",
    image: electronMicroscopyImage,
  },
  {
    title: "A New Beginning",
    date: "IISc",
    description:
      "As my time at IISc came to an end, we celebrated with some great food. End means a new beginning.",
    image: newBeginningImage,
  },
];

function Memories() {
  return (
    <main className="memories-page">
<Helmet>
  <title>Memories & Experiences | Skin Cell Biology Lab</title>

  <meta
    name="description"
    content="Explore memorable meetings, conferences, travels, collaborations and experiences from the scientific journey of the Skin Cell Biology Lab."
  />

  <meta
    name="keywords"
    content="Skin Cell Biology Lab memories, scientific conferences, research meetings, laboratory experiences, scientific collaborations"
  />

  <link
    rel="canonical"
    href="https://sarmisthamahanty.in/memories"
  />

  <meta
    property="og:title"
    content="Memories & Experiences | Skin Cell Biology Lab"
  />

  <meta
    property="og:description"
    content="Explore meetings, conferences, travels, collaborations and memorable experiences from our scientific journey."
  />

  <meta
    property="og:type"
    content="website"
  />

  <meta
    property="og:url"
    content="https://sarmisthamahanty.in/memories"
  />
</Helmet>
      {/* HERO */}

      <section className="memories-hero">

        <div className="memories-label">
          SKIN CELL BIOLOGY LAB / MEMORIES
        </div>

        <h1>
          Moments beyond
          <br />
          the <em>laboratory.</em>
        </h1>

        <p>
          A collection of memorable moments, meetings,
          conferences, travels and experiences from our
          scientific journey.
        </p>

      </section>


      {/* MEMORIES */}

      <section className="memories-section">

        <div className="memories-index">
          01 / MEMORIES
        </div>


        <div className="memories-grid">

          {memories.map((memory, index) => (

            <article
              className={
                memory.images
                  ? "memory-card memory-card-featured"
                  : "memory-card"
              }
              key={index}
            >

              {/* IMAGES */}

              {memory.images ? (

                <div className="memory-images">

                  {memory.images.map((image, imageIndex) => (

                    <div
                      className="memory-image"
                      key={imageIndex}
                    >

                      <img
                        src={image}
                        alt={`${memory.title} ${imageIndex + 1}`}
                      />

                    </div>

                  ))}

                </div>

              ) : (

                <div className="memory-image">

                  {memory.image ? (

                    <img
                      src={memory.image}
                      alt={memory.title}
                    />

                  ) : (

                    <div className="memory-placeholder">
                      PHOTO
                    </div>

                  )}

                </div>

              )}


              {/* DETAILS */}

              <div className="memory-content">

                <span className="memory-date">
                  {memory.date}
                </span>

                <h2>
                  {memory.title}
                </h2>

                <p>
                  {memory.description}
                </p>

              </div>

            </article>

          ))}

        </div>

      </section>

    </main>
  );
}

export default Memories;