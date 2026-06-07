import { rowClass, formatPrice, formatDate, daysUntil } from '../utils.js';

// Grid of medicines. Per the spec, Notes is intentionally not shown here.
export default function MedicineGrid({ medicines, onSell, onDelete }) {
  if (medicines.length === 0) {
    return <p className="empty">No medicines found.</p>;
  }

  return (
    <table className="grid">
      <thead>
        <tr>
          <th>Full Name</th>
          <th>Brand</th>
          <th>Expiry Date</th>
          <th className="num">Quantity</th>
          <th className="num">Price</th>
          <th className="actions-col">Actions</th>
        </tr>
      </thead>
      <tbody>
        {medicines.map((m) => {
          const days = daysUntil(m.expiryDate);
          return (
            <tr key={m.id} className={rowClass(m)}>
              <td>{m.fullName}</td>
              <td>{m.brand}</td>
              <td>
                {formatDate(m.expiryDate)}
                {days < 0 && <span className="badge">expired</span>}
                {days >= 0 && days < 30 && <span className="badge">{days}d left</span>}
              </td>
              <td className="num">{m.quantity}</td>
              <td className="num">${formatPrice(m.price)}</td>
              <td className="actions-col">
                <button
                  className="btn btn-sm"
                  disabled={m.quantity < 1}
                  onClick={() => onSell(m)}
                >
                  Sell
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => onDelete(m)}
                >
                  Delete
                </button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
