import { useState } from 'react';
import { formatPrice } from '../utils.js';

// Modal dialog to record a sale for a selected medicine.
export default function SaleDialog({ medicine, onConfirm, onClose }) {
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  const qty = Number(quantity) || 0;
  const total = (qty * medicine.price).toFixed(2);

  async function handleConfirm() {
    setError(null);
    if (qty < 1) {
      setError('Quantity must be at least 1.');
      return;
    }
    if (qty > medicine.quantity) {
      setError(`Only ${medicine.quantity} in stock.`);
      return;
    }
    setSaving(true);
    try {
      await onConfirm(medicine, qty);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Sell {medicine.fullName}</h2>
        <p className="muted">
          In stock: {medicine.quantity} · Unit price: ${formatPrice(medicine.price)}
        </p>

        {error && <div className="alert">{error}</div>}

        <label>
          Quantity to sell
          <input
            type="number"
            min="1"
            max={medicine.quantity}
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            autoFocus
          />
        </label>

        <p className="total">Total: ${total}</p>

        <div className="modal-actions">
          <button className="btn" onClick={onClose} disabled={saving}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleConfirm} disabled={saving}>
            {saving ? 'Recording…' : 'Confirm Sale'}
          </button>
        </div>
      </div>
    </div>
  );
}
