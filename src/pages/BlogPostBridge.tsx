import { useState } from "react";
import "./BlogPostBridge.css";

function BlogPostBridge() {
    const [comment, setComment] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  return (
    <main className="blog-bridge-page">

      <article className="blog-bridge-post">

        <div className="blog-bridge-label">
          SKIN CELL BIOLOGY LAB / BLOG
        </div>

        <h1>
          To bridge the gap between
          <br />
          <em>basic and medical science</em>
        </h1>

        <div className="blog-bridge-author">
          Sarmistha Mahanty
        </div>

        <div className="blog-bridge-content">

          <p>
            In an era focused on precision medicine, personalized healthcare,
            and multidisciplinary research, a significant gap still exists
            between scientists and medical professionals. Since the medical
            community directly interacts with patients, their willingness and
            effort to adapt to these changes are crucial. However, the majority
            of hospitals and medical institutes (except some national-level
            organizations) in India lack the necessary research infrastructure
            and practices.
          </p>

          <p>
            To achieve the desired outcomes, scientists and medical researchers
            must collaborate and work together. I had a chance to meet and talk
            to a group of senior medical practitioners in the field of my
            research. However, upon sharing my research work with them, I was
            surprised to see their lackadaisical attitude toward it.
          </p>

          <p>
            That day I felt the gap. On another occasion, I participated in a
            panel discussion on the “interface between basic and clinical
            research,” where international medical researchers were also
            present. People were discussing how we can bridge the gap to
            smoothen the medical journey or treatment procedures. I was happy
            to find out that there are at least one or two hospitals in India
            taking forward the concept of personalized medicine in treating
            cancer.
          </p>

          <p>
            There are some scientists who have succeeded in influencing medical
            practices with personalized medical care in some semi-government
            medical institutes. The whole purpose is not to enforce either
            basic or clinical research across the field but only to incorporate
            the latest or modified ideas as an additional tool in empowering
            the treatment procedure.
          </p>

          <p className="blog-bridge-question">
            The question is, what should be the first move and from where should
            we start?
          </p>

          <p className="blog-bridge-question">
            How can we get the attention or interest of medical practitioners
            from remote areas?
          </p>

          <p>
            There are funding agencies that support the move, but is there
            anyone who will support starting the initiative?
          </p>

          <section className="blog-bridge-comments">

            <h2>Leave a Comment</h2>

            <p>
              Your email address will not be published. Required fields are
              marked *
            </p>

            <div className="comment-form">

             <label>
  Name *
  <input
    type="text"
    value={name}
    onChange={(e) => setName(e.target.value)}
  />
</label>

            <label>
  Email *
  <input
    type="email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />
</label>

           <label>
  Website
  <input
    type="text"
    value={website}
    onChange={(e) => setWebsite(e.target.value)}
  />
</label>

             <label>
  Comment *
  <textarea
    rows={6}
    value={comment}
    onChange={(e) => setComment(e.target.value)}
  ></textarea>
</label>

              <label className="comment-checkbox">
                <input type="checkbox" />
                Save my name, email, and website in this browser for the next
                time I comment.
              </label>

              <button
  type="button"
  onClick={() => {
    if (!comment.trim() || !name.trim() || !email.trim()) {
      alert("Please fill in the required fields.");
      return;
    }

    const subject = encodeURIComponent(
      `Comment on "To bridge the gap between basic and medical science" from ${name}`
    );

    const body = encodeURIComponent(
      `Name: ${name}
Email: ${email}
Website: ${website || "Not provided"}

Comment:
${comment}`
    );

    window.location.href =
      `mailto:smahanty@ggn.amity.edu?subject=${subject}&body=${body}`;
  }}
>
  Post Comment
</button>

            </div>

          </section>

        </div>

      </article>

    </main>
  );
}

export default BlogPostBridge;