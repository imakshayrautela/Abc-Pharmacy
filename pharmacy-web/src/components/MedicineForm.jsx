import { useState } from 'react';

const EMPTY = {
  fullName: '',
  brand: '',
  expiryDate: '',
  quantity: '',
  price: '',
  notes: '',
};

// Form to add a new medicine.
export default function MedicineForm({ onCreate }) {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    if (!form.fullName.trim() || !form.brand.trim() || !form.expiryDate) {
      setError('Full name, brand and expiry date are required.');
      return;
    }

    setSaving(true);
    try {
      await onCreate({
        fullName: form.fullName.trim(),
        brand: form.brand.trim(),
        notes: form.notes.trim(),
        expiryDate: form.expiryDate,
        quantity: Number(form.quantity) || 0,
        price: Number(form.price) || 0,
      });
      setForm(EMPTY);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>Add Medicine</h2>
      {error && <div className="alert">{error}</div>}

      <div className="form-grid">
        <label>
          Full Name *
          <input
            value={form.fullName}
            onChange={(e) => update('fullName', e.target.value)}
            placeholder="e.g. Paracetamol 500mg"
          />
        </label>

        <label>
          Brand *
          <input
            value={form.brand}
            onChange={(e) => update('brand', e.target.value)}
            placeholder="e.g. Panadol"
          />
        </label>

        <label>
          Expiry Date *
          <input
            type="date"
            value={form.expiryDate}
            onChange={(e) => update('expiryDate', e.target.value)}
          />
        </label>

        <label>
          Quantity
          <input
            type="number"
            min="0"
            value={form.quantity}
            onChange={(e) => update('quantity', e.target.value)}
            placeholder="0"
          />
        </label>

        <label>
          Price
          <input
            type="number"
            min="0"
            step="0.01"
            value={form.price}
            onChange={(e) => update('price', e.target.value)}
            placeholder="0.00"
          />
        </label>

        <label className="full-width">
          Notes
          <textarea
            rows="2"
            value={form.notes}
            onChange={(e) => update('notes', e.target.value)}
            placeholder="Optional notes"
          />
        </label>
      </div>

      <button className="btn btn-primary" type="submit" disabled={saving}>
        {saving ? 'Saving…' : 'Add Medicine'}
      </button>
    </form>
  );
}
