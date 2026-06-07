using PharmacyApp.Api.Models;

namespace PharmacyApp.Api.Services;

public class SaleService : ISaleService
{
    private readonly JsonStore<Sale> _saleStore;
    private readonly JsonStore<Medicine> _medicineStore;
    private readonly SemaphoreSlim _saleLock = new(1, 1);

    public SaleService(JsonStore<Sale> saleStore, JsonStore<Medicine> medicineStore)
    {
        _saleStore = saleStore;
        _medicineStore = medicineStore;
    }

    public async Task<IReadOnlyList<Sale>> GetAllAsync()
    {
        var all = await _saleStore.ReadAllAsync();
        return all.OrderByDescending(s => s.SoldAtUtc).ToList();
    }

    public async Task<SaleResult> RecordSaleAsync(SaleInput input)
    {
        // Serialize sales so stock decrements don't race each other.
        await _saleLock.WaitAsync();
        try
        {
            var medicines = await _medicineStore.ReadAllAsync();
            var medicine = medicines.FirstOrDefault(m => m.Id == input.MedicineId);
            if (medicine is null)
                return SaleResult.Fail("Medicine not found.");

            if (input.QuantitySold <= 0)
                return SaleResult.Fail("Quantity sold must be at least 1.");

            if (medicine.Quantity < input.QuantitySold)
                return SaleResult.Fail($"Insufficient stock. Only {medicine.Quantity} unit(s) available.");

            medicine.Quantity -= input.QuantitySold;
            await _medicineStore.WriteAllAsync(medicines);

            var sale = new Sale
            {
                Id = Guid.NewGuid(),
                MedicineId = medicine.Id,
                MedicineName = medicine.FullName,
                QuantitySold = input.QuantitySold,
                UnitPrice = medicine.Price,
                SoldAtUtc = DateTime.UtcNow
            };

            var sales = await _saleStore.ReadAllAsync();
            sales.Add(sale);
            await _saleStore.WriteAllAsync(sales);

            return SaleResult.Ok(sale);
        }
        finally
        {
            _saleLock.Release();
        }
    }
}
