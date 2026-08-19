import { useState } from "react";
import "./BlogPostGender.css";
import genderBlogImage from "../assets/blog/2.png";
function BlogPostGender() {
    const [comment, setComment] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  return (
    <main className="blog-gender-page">

      <article className="blog-gender-post">

        <div className="blog-gender-label">
          SKIN CELL BIOLOGY LAB / BLOG
        </div>

        <h1>
          Do cells have a gender?
          <br />
          <em>(let’s imagine)</em>
        </h1>

        <div className="blog-gender-content">

          <p>
            The micron-level societies of cells also exhibit social behaviours
            such as communication, competition, and division of labour. Do they
            imitate gender stereotypes? As researchers, we track cellular
            behaviour because it is important in maintaining tissue function.
            Here, I am sharing a novel perspective on the gender allocation of
            skin cells, keratinocytes, and melanocytes based on their functional
            behavior, not based on genetic code (chromosomes)!
          </p>

          <p>
            Keratinocytes make up about 95% of the skin’s total cell population,
            while melanocytes and some other cells account for the remaining 5%.
            Our body is protected from harmful UV (ultraviolet) rays through a
            pigment granule called melanosomes that melanocytes produce.
            Melanocytes stay much deeper in the skin, so they transfer
            melanosomes to keratinocytes that stay at the surface and provide
            photoprotection.
          </p>

          <p>
            Melanocytes are large cells with multiple dendrites that transfer
            these pigments to keratinocytes. One melanocyte transfers pigment
            (melanosome) to approximately 40 keratinocytes, a fascinating
            example of cellular cooperation. While keratinocytes are smaller
            they are numerous, serving as the main cells of the skin.
          </p>

         <div className="blog-gender-image">
  <img
    src={genderBlogImage}
    alt="Melanocyte transferring melanin to keratinocytes"
  />
</div>

          <p className="blog-gender-caption">
            The Image represents a melanocyte transferring melanin to
            keratinocytes (Photo credit: Soham Panda).
          </p>

          <p>
            We (researchers/colleagues), always imagined that the “givers”
            melanocytes were male and the “receiver” keratinocytes were female.
            As adults, we first think about reproductive behaviour, and this
            imagination is passed on.
          </p>

          <p>
            But recently, I got a different view of it when Mstr. Soham (my
            child) came across a poster on melanocyte-keratinocyte communication
            (similar to as presented here).
          </p>

          <p>
            Soham asked me, “so melanocytes are females?” I answered that the
            melanocyte is the male partner here. As males donate genetic
            material to a female, melanocytes donate melanin to keratinocytes.
          </p>

          <p>
            He said he thinks melanocytes are likely the females that transfer
            their kids to the male keratinocytes for caring! He gave several
            examples from the nature:
          </p>

          <div className="blog-gender-examples">

            <p>
              <strong>a)</strong> Females are generally bigger and bulkier than
              their male version as in zebrafish, cicadas, bats, and many
              others! Melanocytes are also bigger and bulkier compared to
              keratinocytes.
            </p>

            <p>
              <strong>b)</strong> Males take care of their offspring: In
              beehives, male bees take care of their offspring, and males are
              numerous compared to females.
            </p>

            <p>
              Similarly, melanocytes in the skin are very few compared to
              keratinocytes. Melanocytes are always surrounded by keratinocytes.
              Melanocytes transfer melanosomes (as offspring) to keratinocytes.
              Lastly, keratinocytes determine melanosome fate. (I thought on
              these points and convinced!)
            </p>

            <p>
              <strong>c)</strong> Male penguins and male seahorses are the ones
              who nurture their offspring. Females only pass on their eggs.
            </p>

          </div>

          <p>
            I found his logic to be more convincing than what I explained to him.
          </p>

          <p>
            What are your thoughts on this?
          </p>

          <section className="blog-gender-reference">

            <h2>Science on melanosome transfer:</h2>

            <p>
              Wu, X. and Hammer, J.A., 2014. Melanosome transfer: it is best to
              give and receive. Current opinion in cell biology, 29, pp.1-7.
            </p>

          </section>

        </div>
<section className="blog-gender-comments">

  <h2>Leave a Comment</h2>

  <p>
    Your email address will not be published. Required fields are marked *
  </p>

  <div className="gender-comment-form">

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

    <label className="gender-comment-checkbox">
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
      `Comment on "Do cells have a gender? (let’s imagine)" from ${name}`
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

export default BlogPostGender;