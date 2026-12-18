import { Routes,Route } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Collections from "./pages/Collections";
import Product from "./pages/Product";
import CustomOrders from "./pages/CustomOrders";
import Craftsmanship from "./pages/Craftsmanship";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
function NotFound(){return <section className="page-section"><h1>Page not found</h1><a href="/">Return home</a></section>}
export default function App(){return <Layout><AnimatePresence mode="wait"><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/collections" element={<Collections/>}/><Route path="/product/:id" element={<Product/>}/><Route path="/custom-orders" element={<CustomOrders/>}/><Route path="/craftsmanship" element={<Craftsmanship/>}/><Route path="/gallery" element={<Gallery/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes></AnimatePresence></Layout>}