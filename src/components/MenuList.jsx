import MenuItem from "./MenuItem.jsx";
import "./MenuList.css";

export default function MenuList({ items }) {
  return (
    <section id="menu">
      <h2>Menu</h2>
      <div className="menu-grid">
        {items.map(item => (
          <MenuItem key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
