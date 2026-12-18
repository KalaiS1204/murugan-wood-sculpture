
import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import ProductCard from "../components/ProductCard";
import { products, categories } from "../data/products";

export default function Collections() {
  return (
    <>
      <section className="page-hero">
        <span className="eyebrow">THE COLLECTION</span>
        <h1>
          Art shaped by <em>tradition.</em>
        </h1>
        <p>Browse sculpture categories and selected works.</p>
      </section>

      <section className="page-section">
        <SectionTitle
          eyebrow="NINE COLLECTIONS"
          title="Explore categories"
          description="Discover the beauty of traditional wood craftsmanship."
        />

        <div className="category-grid">
          {categories.map((c, i) => (
            <Link
              to={`/gallery?category=${encodeURIComponent(c.name)}`}
              className="category-tile"
              key={c.name}
            >
              <div className="category-image-wrap">
                <img
                  src={c.image}
                  alt={c.name}
                  className="category-image"
                  loading="lazy"
                />

                <span className="category-number">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="category-content">
                <h3>{c.name}</h3>
                <p>{c.description}</p>
                <b>Explore Collection ↗</b>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="cream-section">
        <SectionTitle
          eyebrow="ORIGINAL WORKS"
          title="Sculpture catalogue"
          description="Prices and specifications are shared on enquiry."
        />

        <div className="product-grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}
