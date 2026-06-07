using PharmacyApp.Api.Models;

namespace PharmacyApp.Api.Services;

public interface IMedicineService
{
    Task<IReadOnlyList<Medicine>> GetAllAsync(string? search = null);
    Task<Medicine?> GetByIdAsync(Guid id);
    Task<Medicine> CreateAsync(MedicineInput input);
    Task<Medicine?> UpdateAsync(Guid id, MedicineInput input);
    Task<bool> DeleteAsync(Guid id);
}
