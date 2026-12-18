
export const products = [
  ["The Spirit of Cricket", "Cricket Player Wooden Sculpture", "Customized Wooden Products"],
  ["Divine Lord Murugan", "Traditional Lord Murugan Sculpture", "God & Goddess Sculptures"],
  ["Cosmic Dance of Nataraja", "Lord Shiva Sculpture", "Religious & Spiritual Sculptures"],
  ["The Majestic Crocodile", "Crocodile Sculpture", "Animal & Bird Sculptures"],
  ["Personalized Human Portrait", "Custom Human Portrait", "Customized Wooden Products"],
  ["Royal White Elephant", "Elephant Sculpture", "Animal & Bird Sculptures"],
  ["Blessings of Lord Ganesha", "Traditional Ganesha Sculpture", "God & Goddess Sculptures"],
  ["Divine Temple Masterpiece", "Intricate Deity Sculpture", "Temple Sculptures"],
  ["Heritage Divine Carving", "Traditional Deity Sculpture", "God & Goddess Sculptures"],
  ["Wisdom of the Sages", "Meditating Sage Sculpture", "Religious & Spiritual Sculptures"],
  ["Divine Heritage Collection", "Traditional Deity Sculpture", "Religious & Spiritual Sculptures"],
  ["Veera Anjaneya – The Divine Strength", "Lord Hanuman Sculpture", "God & Goddess Sculptures"],
  ["Serenity of Buddha", "Meditating Buddha Sculpture", "Religious & Spiritual Sculptures"]
].map(([name, description, category], i) => ({
  id: i + 1,
  name,
  description,
  category,
  image: `/images/product-${String(i + 1).padStart(2, "0")}.jpg`
}));

export const categories = [
  {
    name: "God & Goddess Sculptures",
    description: "Traditional divine forms and devotional artwork.",
    image: "/images/god-goddess-sculptures.jpg"
  },
  {
    name: "Religious & Spiritual Sculptures",
    description: "Sculptures inspired by faith and spiritual traditions.",
    image: "/images/religious-spiritual-sculptures.jpg"
  },
  {
    name: "Temple Sculptures",
    description: "Artworks for temples and sacred spaces.",
    image: "/images/temple-sculptures.jpg"
  },
  {
    name: "Animal & Bird Sculptures",
    description: "Decorative forms inspired by the natural world.",
    image: "/images/animal-bird-sculptures.jpg"
  },
  {
    name: "Home Decoration",
    description: "Traditional accents for thoughtfully styled spaces.",
    image: "/images/home-decoration.jpg"
  },
  {
    name: "Furniture & Interior Carvings",
    description: "Carved details for interiors and furnishings.",
    image: "/images/furniture-interior-carvings.jpg"
  },
  {
    name: "Pooja Accessories",
    description: "Traditional pieces for prayer spaces.",
    image: "/images/pooja-accessories.jpg"
  },
  {
    name: "Wooden Toys & Traditional Art",
    description: "Traditional art and handcrafted keepsakes.",
    image: "/images/wooden-toys-traditional-art.jpg"
  },
  {
    name: "Customized Wooden Products",
    description: "Personalized creations made to your requirements.",
    image: "/images/customized-wooden-products.jpg"
  }
];

export const whatsappNumber = "916369857998";

export const whatsappLink = (message) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
