import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import MenuList from "./components/MenuList.jsx";
import OpeningHours from "./components/OpeningHours.jsx";
import ContactForm from "./components/ContactForm.jsx";
import Footer from "./components/Footer.jsx";
import { menu } from "./data/menu.js";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <MenuList items={menu} />
        <OpeningHours />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
