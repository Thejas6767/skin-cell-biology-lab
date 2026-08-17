import "./BlogPosts.css";

const blogPosts = [
  {
    title: "The Skin: A battleground",
    description:
      "We are exposed to millions of germs every moment, yet we manage to stay healthy. We are also exposed to harmful ultraviolet rays (UV), but we are still alive. Despite…",
    author: "sarmisthamahanty01@gmail.com",
    link: "/blog-post/the-skin-a-battleground",
  },
  {
    title: "Do cells have a gender? (let’s imagine)",
    description:
      "The micron-level societies of cells also exhibit social behaviours such as communication, competition, and division of labour. Do they imitate gender stereotypes? As researchers, we track cellular behaviour because it is important…",
    author: "sarmisthamahanty01@gmail.com",
    link: "/blog-post/do-cells-have-a-gender-lets-imagine",
  },
  {
    title: "WHY SHOULD YOUNG WOMEN CONSIDER A CAREER IN SCIENCE?",
    description: "",
    author: "sarmisthamahanty01@gmail.com",
    link: "/blog-post/why-should-young-women-consider-a-career-in-science",
  },
  {
    title: "To bridge the gap between basic and medical science",
    description:
      "Sarmistha Mahanty In an era focused on precision medicine, personalized healthcare, and multidisciplinary research, a significant gap still exists between scientists and medical professionals. Since the medical community directly interacts…",
    author: "sarmisthamahanty01@gmail.com",
link: "/blog-post/to-bridge-the-gap-between-basic-and-medical-science",
  },
];

function BlogPosts() {
  return (
    <main className="blog-page">

      <section className="blog-hero">

        <div className="blog-label">
          SKIN CELL BIOLOGY LAB / BLOG POSTS
        </div>

        <h1>
          Thoughts from
          <br />
          the <em>laboratory.</em>
        </h1>

        <p>
          Articles and thoughts shared through our scientific journey.
        </p>

      </section>

      <section className="blog-section">

        <div className="blog-index">
          01 / BLOG POSTS
        </div>

        <div className="blog-grid">

          {blogPosts.map((post, index) => (

            <article className="blog-card" key={index}>

              <div className="blog-number">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="blog-content">

                <h2>
                  {post.title}
                </h2>

                {post.description && (
                  <p>
                    {post.description}
                  </p>
                )}

                <span className="blog-author">
                  {post.author}
                </span>

                {(index === 0 || index === 1 || index === 2 || index === 3) && (
                  <a
                    className="blog-read-more"
                    href={post.link}
                  >
                    Read Article →
                  </a>
                )}

              </div>

            </article>

          ))}

        </div>

      </section>

    </main>
  );
}

export default BlogPosts;