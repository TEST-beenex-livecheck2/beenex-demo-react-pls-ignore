import { hours } from "../data/menu.js";

export default function OpeningHours() {
  return (
    <section id="hours">
      <h2>Opening hours</h2>
      <table>
        <tbody>
          {hours.map(row => (
            <tr key={row.day}>
              <td>{row.day}</td>
              <td>{row.open + " - " + row.close}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
