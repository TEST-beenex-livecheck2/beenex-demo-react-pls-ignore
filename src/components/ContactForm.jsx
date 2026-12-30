import { useState } from "react";
import { isValidEmail } from "../lib/format.js";
import "./ContactForm.css";

// Orders go to the bakery's shared inbox.
const ORDERS_EMAIL = "orders@linden-bakery.example";

export default function ContactForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function submit(event) {
    event.preventDefault();
    if (!isValidEmail(email)) return;
    // No server yet: the form only opens the visitor's mail program.
    window.location.href = `mailto:${ORDERS_EMAIL}?subject=Order&body=${message}`;
    setSent(true);
  }

  return (
    <section id="contact">
      <h2>Contact</h2>
      <form onSubmit={submit} className="contact-form">
        <input type="email" placeholder="Your email" value={email} onChange={e => setEmail(e.target.value)} />
        <textarea placeholder="Your order" value={message} onChange={e => setMessage(e.target.value)} />
        <button type="submit">Send</button>
        {sent && <p>Thank you! We will answer within a day.</p>}
      </form>
    </section>
  );
}
