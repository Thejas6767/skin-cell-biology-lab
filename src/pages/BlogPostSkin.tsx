import { useState } from "react";
import "./BlogPostSkin.css";
import skinBlogImage from "../assets/blog/1.png";
function BlogPostSkin() {
  const [comment, setComment] = useState("");
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [website, setWebsite] = useState("");
  return (
    <main className="blog-post-page">

      <article className="blog-post">

        <div className="blog-post-label">
          SKIN CELL BIOLOGY LAB / BLOG
        </div>

        <h1>
          The Skin:
          <br />
          <em>A battleground</em>
        </h1>

        <div className="blog-post-author">
          Sarmistha Mahanty
        </div>

        <div className="blog-post-content">

          <p>
            We are exposed to millions of germs every moment, yet we manage
            to stay healthy. We are also exposed to harmful ultraviolet rays
            (UV), but we are still alive. Despite our bodies comprising 70%
            water, we lead terrestrial lives. Isn’t it surprising?
          </p>

          <p>
            The body’s largest organ, the skin, works relentlessly to face
            the environment and make the above possible. The skin is specially
            equipped with a ‘skin barrier’ that acts as border control,
            constantly dealing with environmental threats. On the other hand,
            it communicates with internal organs such as the gut and the brain,
            ensuring our environmental adaptation. Due to the absence of blood
            vessels, a nutrient-deficient environment always prevails in the skin.
          </p>

          <p>
            Despite its critical role, the skin does not get much attention or
            care as an important organ. Overall, it is not an overstatement to
            compare the skin to the battalion within the country’s borders that
            works hard to maintain the internal system functioning with lesser
            highlights.
          </p>

          <div className="blog-post-image">
  <img
    src={skinBlogImage}
    alt="The Skin: A battleground"
  />
</div>

          <p className="image-caption">
            The image depicts the human skin and its barrier formed by
            keratinocytes. The cartoon, in the form of a soldier, represents
            keratinocyte life-cycle stages with protective weapons (organelles).
            Each stage corresponds to the in vivo skin layers. The sword
            represents active protection through cytokines and AMPs
            (antimicrobial peptides) secreted from the respective cells.
          </p>

          <p>
            The skin barrier is the surface of our body that we see and touch,
            and it sheds on a monthly basis. It is a multilayered epithelium
            having specialized features to cope with the environment. A unique
            cell type called keratinocytes form the skin barrier. Keratinocytes
            delve into different physiological/functional forms in their
            life-cycle.
          </p>

          <p>
            All these functional forms are differently equipped with organelles,
            the subcellular compartments that collectively take care of body’s
            protection. As shown, they receive melanosomes from melanocytes
            (another cell type of the skin) for protection from UV
            (ultraviolet rays). When we go out to the sun and get exposed to UV,
            keratinocytes signal melanocytes to donate melanosomes to them,
            which then helps in photoprotection, and as a result, we see skin
            tanning.
          </p>

          <p>
            In the next stage of their life-cycle, keratinocytes produce
            multifunctional lysosomes that help in cell survival and also
            protect from microbes. In the second last stage keratinocytes are
            equipped with lamellar bodies, a specialized organelle that
            otherwise is not present in any other cells. Lamellar bodies secrete
            components that form the hydrophobic barrier and the antimicrobial
            barrier and also regulate the renewal of the skin barrier over time.
          </p>

          <p>
            Cytokines produced from keratinocytes additionally protect the skin
            and also regulate overall skin barrier health. This is how healthy
            skin is maintained and protects our body.
          </p>

          <p>
            What happens when the skin barrier is damaged in accidents or in any
            kind of mechanical injury? This is the situation when pathogenic
            microbes enter the body! This is the time when additional support
            from the body’s interior (mainly the immune system) is required.
            Keratinocytes, as soldiers on the body’s surface, secrete chemicals
            (cytokines) that send emergency signals to the other cells to
            prevent infection and heal the wound.
          </p>

          <p>
            As a first response, platelet-mediated blood clotting gives temporary
            protection by blocking the wound. Next, immune cells come to the site
            of injury and destroy the microbes, which give long-term protection.
            In addition, keratinocyte also signals stem cells to proliferate
            (divide to increase in number) quickly, migrate to the wound site,
            and heal the tissue.
          </p>

          <p>
            Therefore, a constant battle is on, and keratinocytes are the
            soldiers active in the body’s border, protecting us!
          </p>

          <section className="blog-references">

            <h2>Scientific references</h2>

            <ol>
              <li>
                Feingold, K.R., 2012. Lamellar bodies: the key to cutaneous
                barrier function. Journal of Investigative Dermatology,
                132(8), pp.1951-1953.
              </li>

              <li>
                Hänel, K.H., Cornelissen, C., Lüscher, B. and Baron, J.M.,
                2013. Cytokines and the skin barrier. International journal
                of molecular sciences, 14(4), pp.6720-6745.
              </li>

              <li>
                Mahanty, S., Dakappa, S.S., Shariff, R., Patel, S., Swamy,
                M.M., Majumdar, A. and Setty, S.R.G., 2019. Keratinocyte
                differentiation promotes ER stress-dependent lysosome
                biogenesis. Cell death & disease, 10(4), p.269.
              </li>

              <li>
                Raposo, G. and Marks, M.S., 2007. Melanosomes—dark organelles
                enlighten endosomal membrane transport. Nature reviews
                Molecular cell biology, 8(10), pp.786-797.
              </li>
            </ol>

          </section>

        </div>
<section className="blog-comments">

  <h2>Leave a Comment</h2>

  <p>
    Your email address will not be published. Required fields are marked *
  </p>

  <div className="comment-form">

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

    <label className="comment-checkbox">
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
      `Comment on "The Skin: A battleground" from ${name}`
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

export default BlogPostSkin;