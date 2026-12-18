
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Truck,
  CreditCard,
  Instagram
} from "lucide-react";

import { whatsappLink } from "../data/products";

export default function Contact() {
  return (
    <>
      <section className="page-hero">
        <span className="eyebrow">GET IN TOUCH</span>
        <h1>Let's talk about <em>your idea.</em></h1>
        <p>
          For product details, custom orders, temple enquiries and wholesale enquiries.
        </p>
      </section>

      <section className="contact-layout">
        <div className="contact-info">
          <h2>Contact details</h2>

          <div>
            <Phone />
            <p>
              <b>Phone</b>
              <a href="tel:+916369857998">+91 6369857998</a>
            </p>
          </div>

          <div>
            <Mail />
            <p>
              <b>Email</b>
              <a href="mailto:vigneshmurugan646@gmail.com">
                vigneshmurugan646@gmail.com
              </a>
            </p>
          </div>

          <div>
            <Instagram />
            <p>
              <b>Instagram</b>
              <a
                href="https://www.instagram.com/murugan_sculpture?hvrq=MWc4eDVheXFueWZ0ag=="
                target="_blank"
                rel="noopener noreferrer"
                className="instagram-link"
              >
                @murugan_sculpture ↗
              </a>
            </p>
          </div>

          <div>
            <MapPin />
            <p>
              <b>Location</b>
              <span>Kallakurichi, Tamil Nadu, India</span>
            </p>
          </div>

          <div>
            <Clock />
            <p>
              <b>Working hours</b>
              <span>9:00 AM – 8:00 PM · All 7 days</span>
            </p>
          </div>

          <div>
            <Truck />
            <p>
              <b>Delivery</b>
              <span>Home delivery available</span>
            </p>
          </div>

          <div>
            <CreditCard />
            <p>
              <b>Payments</b>
              <span>Cash and UPI</span>
            </p>
          </div>

          <a
            className="btn btn-dark"
            href={whatsappLink(
              "Hello Murugan Wood Sculpture, I would like to make an enquiry."
            )}
            target="_blank"
            rel="noreferrer"
          >
            Message on WhatsApp ↗
          </a>
        </div>

        <div className="map-panel">
          <MapPin size={38} />
          <h3>Visit Murugan Wood Sculpture</h3>
          <p>Kallakurichi, Tamil Nadu, India</p>
          <a
            className="text-link"
            href="https://www.google.com/maps/search/?api=1&query=Kallakurichi%2C+Tamil+Nadu%2C+India"
            target="_blank"
            rel="noreferrer"
          >
            Open location in Google Maps ↗
          </a>
        </div>
      </section>
    </>
  );
}
