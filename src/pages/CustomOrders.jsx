
import { useState, useEffect } from "react";
import { whatsappLink } from "../data/products";

const types = [
  "God & Goddess Sculpture",
  "Temple Idol",
  "Human Portrait",
  "Family Sculpture",
  "Animal Sculpture",
  "Large Temple Sculpture",
  "Architectural Carving",
  "Name Plate",
  "Wooden Trophy",
  "Occasion Gift",
  "Miniature Sculpture",
  "Other"
];

export default function CustomOrders() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    type: types[0],
    design: "",
    size: "",
    quantity: "1",
    requirements: ""
  });

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (!file) {
      setPreview("");
      return;
    }

    const imageUrl = URL.createObjectURL(file);
    setPreview(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [file]);

  const update = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleFile = (e) => {
    const selectedFile = e.target.files?.[0];

    if (!selectedFile) return;

    if (!selectedFile.type.startsWith("image/")) {
      alert("Please select a valid image.");
      e.target.value = "";
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      alert("Please select an image smaller than 10 MB.");
      e.target.value = "";
      return;
    }

    setFile(selectedFile);
  };

  const removeFile = () => {
    setFile(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
Hello Murugan Wood Sculpture,

I would like to enquire about a custom order.

Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email || "Not provided"}

Sculpture type: ${form.type}
Preferred design: ${form.design || "Not specified"}
Approximate size: ${form.size || "Not specified"}
Quantity: ${form.quantity}

Requirements:
${form.requirements || "Not specified"}

${file ? "I have selected a reference image. I will attach the actual image in this WhatsApp chat." : "No reference image selected."}

Please share the price and further details.
    `.trim();

    window.open(
      whatsappLink(message),
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <>
      <section className="page-hero">
        <span className="eyebrow">PERSONALIZED CRAFT</span>
        <h1>
          Your idea, <em>crafted with care.</em>
        </h1>
        <p>Tell us about the sculpture you have in mind.</p>
      </section>

      <section className="form-section">
        <div className="form-intro">
          <h2>Request a custom sculpture</h2>
          <p>
            Share your preferred design and requirements.
            Your enquiry will open in WhatsApp so our team
            can respond directly.
          </p>

          <ul>
            {types.slice(0, 8).map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>

        <form className="enquiry-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>
              Your name
              <input
                name="name"
                value={form.name}
                onChange={update}
                required
              />
            </label>

            <label>
              Phone number
              <input
                name="phone"
                value={form.phone}
                onChange={update}
                required
                type="tel"
              />
            </label>
          </div>

          <label>
            Email address
            <input
              name="email"
              value={form.email}
              onChange={update}
              type="email"
            />
          </label>

          <label>
            Sculpture type
            <select
              name="type"
              value={form.type}
              onChange={update}
            >
              {types.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>

          <label>
            Preferred design
            <textarea
              name="design"
              value={form.design}
              onChange={update}
              rows="2"
            />
          </label>

          <div className="form-row">
            <label>
              Approximate size
              <input
                name="size"
                value={form.size}
                onChange={update}
                placeholder="If known"
              />
            </label>

            <label>
              Quantity
              <input
                name="quantity"
                value={form.quantity}
                onChange={update}
                type="number"
                min="1"
              />
            </label>
          </div>

          <label>
            Requirements
            <textarea
              name="requirements"
              value={form.requirements}
              onChange={update}
              rows="4"
              placeholder="Describe your idea..."
            />
          </label>

          <label>
            Reference image (optional)
            <input
              type="file"
              accept="image/*"
              onChange={handleFile}
            />
          </label>

          {preview && (
            <div className="reference-preview">
              <p>Selected reference image</p>

              <img
                src={preview}
                alt="Selected sculpture reference"
              />

              <span>{file.name}</span>

              <button
                type="button"
                onClick={removeFile}
                className="remove-reference"
              >
                Remove image
              </button>
            </div>
          )}

          <p className="image-upload-note">
            After WhatsApp opens, attach your selected
            reference image using the attachment option
            before sending your enquiry.
          </p>

          <button className="btn btn-dark" type="submit">
            Send enquiry on WhatsApp ↗
          </button>
        </form>
      </section>
    </>
  );
}
