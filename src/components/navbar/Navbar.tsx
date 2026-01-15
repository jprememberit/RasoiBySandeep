import PillNav from "../PillNav";
import "@/components/PillNav.css";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Order", href: "#order" },
];

export default function Navbar() {
  return (
    <header aria-label="Site navigation">
      <PillNav
        logo="/rasoi.jpg"
        logoAlt="Rasoi by Sandeep"
        items={navItems}
        baseColor="rgba(0,0,0,0.65)"   // bak “ramma” + hover-sirkel + logo bg
        pillColor="transparent"        // fjerner hvit “boks”
        pillTextColor="#ffffff"        // vanlig tekst hvit
        hoveredPillTextColor="#ffffff" // tekst på hover hvit
        initialLoadAnimation={true}
      />

    </header>
  );
}
