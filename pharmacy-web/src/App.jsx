import { useEffect, useState, useCallback } from 'react';
import { api } from './api/client.js';
import MedicineGrid from './components/MedicineGrid.jsx';
import MedicineForm from './components/MedicineForm.jsx';
import SaleDialog from './components/SaleDialog.jsx';
import SalesHistory from './components/SalesHistory.jsx';

export default function App() {
  const [tab, setTab] = useState('inventory'); // 'inventory' | 'sales'
  const [medicines, setMedicines] = useState([]);
  const [sales, setSales] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [sellTarget, setSellTarget] = useState(null);

  const loadMedicines = useCallback(async (term) => {
    setLoading(true);
    setError(null);
    try {
      setMedicines(await api.listMedicines(term));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadSales = useCallback(async () => {
    try {
      setSales(await api.listSales());
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // Debounce the search input -> server query (search lives on the API).
  useEffect(() => {
    const t = setTimeout(() => loadMedicines(search), 250);
    return () => clearTimeout(t);
  }, [search, loadMedicines]);

  useEffect(() => {
    loadSales();
  }, [loadSales]);

  async function handleCreate(medicine) {
    await api.createMedicine(medicine);
    await loadMedicines(search);
  }

  async function handleDelete(medicine) {
    if (!window.confirm(`Delete "${medicine.fullName}"?`)) return;
    try {
      await api.deleteMedicine(medicine.id);
      await loadMedicines(search);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleConfirmSale(medicine, quantity) {
    await api.recordSale({ medicineId: medicine.id, quantitySold: quantity });
    setSellTarget(null);
    await Promise.all([loadMedicines(search), loadSales()]);
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>💊 ABC Pharmacy</h1>
        <nav className="tabs">
          <button
            className={tab === 'inventory' ? 'tab active' : 'tab'}
            onClick={() => setTab('inventory')}
          >
            Inventory
          </button>
          <button
            className={tab === 'sales' ? 'tab active' : 'tab'}
            onClick={() => { setTab('sales'); loadSales(); }}
          >
            Sales ({sales.length})
          </button>
        </nav>
      </header>

      {error && <div className="alert container">{error}</div>}

      {tab === 'inventory' && (
        <main className="container">
          <div className="toolbar">
            <input
              className="search"
              type="search"
              placeholder="Search by medicine name…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <div className="legend">
              <span className="swatch row-expiring" /> Expiring &lt; 30 days
              <span className="swatch row-lowstock" /> Stock &lt; 10
            </div>
          </div>

          {loading ? (
            <p className="empty">Loading…</p>
          ) : (
            <MedicineGrid
              medicines={medicines}
              onSell={setSellTarget}
              onDelete={handleDelete}
            />
          )}

          <MedicineForm onCreate={handleCreate} />
        </main>
      )}

      {tab === 'sales' && (
        <main className="container">
          <h2>Sale Records</h2>
          <SalesHistory sales={sales} />
        </main>
      )}

      {sellTarget && (
        <SaleDialog
          medicine={sellTarget}
          onConfirm={handleConfirmSale}
          onClose={() => setSellTarget(null)}
        />
      )}
    </div>
  );
}
