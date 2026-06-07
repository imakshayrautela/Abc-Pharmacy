using PharmacyApp.Api.Models;

namespace PharmacyApp.Api.Services;

public interface ISaleService
{
    Task<IReadOnlyList<Sale>> GetAllAsync();
    Task<SaleResult> RecordSaleAsync(SaleInput input);
}

public record SaleResult(bool Success, string? Error, Sale? Sale)
{
    public static SaleResult Ok(Sale sale) => new(true, null, sale);
    public static SaleResult Fail(string error) => new(false, error, null);
}
