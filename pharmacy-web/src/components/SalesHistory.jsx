import { formatPrice, formatDateTime } from '../utils.js';

// Read-only table of recorded sales, newest first.
export default function SalesHistory({ sales }) {
  if (sales.length === 0) {
    return <p className="empty">No sales recorded yet.</p>;
  }

  const grandTotal = sales.reduce((sum, s) => sum + s.totalPrice, 0);

  return (
    <table className="grid">
      <thead>
        <tr>
          <th>Date</th>
          <th>Medicine</th>
          <th className="num">Qty</th>
          <th className="num">Unit Price</th>
          <th className="num">Total</th>
        </tr>
      </thead>
      <tbody>
        {sales.map((s) => (
          <tr key={s.id}>
            <td>{formatDateTime(s.soldAtUtc)}</td>
            <td>{s.medicineName}</td>
            <td className="num">{s.quantitySold}</td>
            <td className="num">${formatPrice(s.unitPrice)}</td>
            <td className="num">${formatPrice(s.totalPrice)}</td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <td colSpan="4" className="num"><strong>Grand Total</strong></td>
          <td className="num"><strong>${formatPrice(grandTotal)}</strong></td>
        </tr>
      </tfoot>
    </table>
  );
}
