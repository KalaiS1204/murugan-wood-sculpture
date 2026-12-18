
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <Link
        to={`/product/${product.id}`}
        className="product-image"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.display = "none";
            e.currentTarget.parentElement.classList.add("image-missing");
          }}
        />

        <span className="image-note">
          Original sculpture
          <br />
          {String(product.id).padStart(2, "0")}
        </span>

        <span className="product-view-overlay">
          View Sculpture ↗
        </span>
      </Link>

      <div className="product-info">
        <small>{product.category}</small>

        <h3>{product.name}</h3>

        <p>{product.description}</p>

        <div className="product-card-bottom">
          <span className="enquire-label">
            Enquire for Price
          </span>

          <Link
            to={`/product/${product.id}`}
            className="text-link"
          >
            View details <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
