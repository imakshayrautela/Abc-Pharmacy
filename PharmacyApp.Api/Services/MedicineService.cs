using PharmacyApp.Api.Models;

namespace PharmacyApp.Api.Services;

public class MedicineService : IMedicineService
{
    private readonly JsonStore<Medicine> _store;

    public MedicineService(JsonStore<Medicine> store)
    {
        _store = store;
    }

    public async Task<IReadOnlyList<Medicine>> GetAllAsync(string? search = null)
    {
        var all = await _store.ReadAllAsync();

        if (!string.IsNullOrWhiteSpace(search))
        {
            all = all
                .Where(m => m.FullName.Contains(search.Trim(), StringComparison.OrdinalIgnoreCase))
                .ToList();
        }

        return all
            .OrderBy(m => m.FullName, StringComparer.OrdinalIgnoreCase)
            .ToList();
    }

    public async Task<Medicine?> GetByIdAsync(Guid id)
    {
        var all = await _store.ReadAllAsync();
        return all.FirstOrDefault(m => m.Id == id);
    }

    public async Task<Medicine> CreateAsync(MedicineInput input)
    {
        var all = await _store.ReadAllAsync();
        var medicine = new Medicine
        {
            Id = Guid.NewGuid(),
            FullName = input.FullName.Trim(),
            Notes = input.Notes?.Trim(),
            ExpiryDate = input.ExpiryDate,
            Quantity = input.Quantity,
            Price = decimal.Round(input.Price, 2),
            Brand = input.Brand.Trim()
        };
        all.Add(medicine);
        await _store.WriteAllAsync(all);
        return medicine;
    }

    public async Task<Medicine?> UpdateAsync(Guid id, MedicineInput input)
    {
        var all = await _store.ReadAllAsync();
        var medicine = all.FirstOrDefault(m => m.Id == id);
        if (medicine is null)
            return null;

        medicine.FullName = input.FullName.Trim();
        medicine.Notes = input.Notes?.Trim();
        medicine.ExpiryDate = input.ExpiryDate;
        medicine.Quantity = input.Quantity;
        medicine.Price = decimal.Round(input.Price, 2);
        medicine.Brand = input.Brand.Trim();

        await _store.WriteAllAsync(all);
        return medicine;
    }

    public async Task<bool> DeleteAsync(Guid id)
    {
        var all = await _store.ReadAllAsync();
        var removed = all.RemoveAll(m => m.Id == id);
        if (removed == 0)
            return false;

        await _store.WriteAllAsync(all);
        return true;
    }
}
