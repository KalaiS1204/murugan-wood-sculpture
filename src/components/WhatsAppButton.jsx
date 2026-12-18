import { MessageCircle } from "lucide-react";
import { whatsappLink } from "../data/products";
export default function WhatsAppButton({ product }) {
  const message = product
    ? `Hello Murugan Wood Sculpture, I am interested in your ${product}. Please share the details, price and customization options.`
    : "Hello Murugan Wood Sculpture, I would like to know more about your sculptures and custom orders.";
  return <a className="whatsapp-float" href={whatsappLink(message)} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={23}/></a>;
}