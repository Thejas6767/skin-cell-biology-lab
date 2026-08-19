import { useState } from "react";
import "./BlogPostWomenScience.css";
import blog3Image from "../assets/blog/3.jpg";

function BlogPostWomenScience() {
    const [comment, setComment] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  return (
    <main className="women-science-page">

      <article className="women-science-post">

        <div className="women-science-label">
          SKIN CELL BIOLOGY LAB / BLOG
        </div>

        <h1>
          WHY SHOULD YOUNG WOMEN
          <br />
          <em>CONSIDER A CAREER IN SCIENCE?</em>
        </h1>

        <div className="women-science-author">
          <strong>SARMISTHA MAHANTY</strong>

          <span>
            India Alliance Early Career Fellow
            <br />
            Indian Institute of Science
          </span>
        </div>

        <div className="women-science-content">

          <p className="opening-question">
            The immediate response that came to my mind is:
            <br />
            <strong>“Why not?”</strong>
          </p>
<div className="women-science-image">
  <img
    src={blog3Image}
    alt="Why should young women consider a career in science?"
  />
</div>
          <p>
            They should be considering it for the well-being of the whole
            community. A system will be complete and progressive only with a
            comparable number of young women, as seen in most of the developed
            countries. Women possess a unique natural outlook that becomes
            insightful upon scientific exposure and can enable a system to fit
            itself well.
          </p>

          <p>
            At the same time, young women are the frontline workers when it
            comes to shape the future generations, and can inculcate intrinsic
            thought process to change the outlook of the community.
          </p>

          <p>
            With existing hurdles and problems, we are remarkably progressing
            towards and I am hopeful to witness it soon.
          </p>

        </div>
<section className="women-science-comments">

  <h2>Leave a Comment</h2>

  <p>
    Your email address will not be published. Required fields are marked *
  </p>

  <div className="women-comment-form">

    <label>
  Comment *
  <textarea
    rows={6}
    value={comment}
    onChange={(e) => setComment(e.target.value)}
  ></textarea>
</label>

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

    <label className="women-comment-checkbox">
      <input type="checkbox" />
      Save my name, email, and website in this browser for the next time I
      comment.
    </label>

    <button
  type="button"
  onClick={() => {
    if (!comment.trim() || !name.trim() || !email.trim()) {
      alert("Please fill in the required fields.");
      return;
    }

    const subject = encodeURIComponent(
      `Comment on "Why Should Young Women Consider a Career in Science?" from ${name}`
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
      </article>

    </main>
  );
}

export default BlogPostWomenScience;