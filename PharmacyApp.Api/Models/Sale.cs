namespace PharmacyApp.Api.Models;

/// <summary>
/// A single sale record for a medicine. Captures a snapshot of the
/// medicine name and unit price at the time of sale.
/// </summary>
public class Sale
{
    public Guid Id { get; set; }

    public Guid MedicineId { get; set; }

    public string MedicineName { get; set; } = string.Empty;

    public int QuantitySold { get; set; }

    public decimal UnitPrice { get; set; }

    public decimal TotalPrice => decimal.Round(UnitPrice * QuantitySold, 2);

    public DateTime SoldAtUtc { get; set; }
}
