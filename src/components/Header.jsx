import "./Header.css";

const links = [
  { href: "#menu", label: "Menu" },
  { href: "#hours", label: "Opening hours" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="site-header">
      <a className="logo" href="#top">Linden Bakery</a>
      <nav>
        {links.map(link => (
          <a href={link.href}>{link.label}</a>
        ))}
      </nav>
    </header>
  );
}
