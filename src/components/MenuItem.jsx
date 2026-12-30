import { formatPrice } from "../lib/format.js";

export default function MenuItem({ item }) {
  return (
    <article className="menu-item">
      <img src={item.image} alt={item.name} width="320" height="200" />
      <h3>{item.name}</h3>
      <p className="price">{formatPrice(item.price)}</p>
      {item.vegan && <span className="badge">Vegan</span>}
    </article>
  );
}
