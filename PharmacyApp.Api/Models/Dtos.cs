using System.ComponentModel.DataAnnotations;

namespace PharmacyApp.Api.Models;

/// <summary>Payload for creating or updating a medicine.</summary>
public class MedicineInput
{
    [Required]
    [StringLength(200, MinimumLength = 1)]
    public string FullName { get; set; } = string.Empty;

    public string? Notes { get; set; }

    [Required]
    public DateOnly ExpiryDate { get; set; }

    [Range(0, int.MaxValue)]
    public int Quantity { get; set; }

    [Range(0, double.MaxValue)]
    public decimal Price { get; set; }

    [Required]
    [StringLength(200, MinimumLength = 1)]
    public string Brand { get; set; } = string.Empty;
}

/// <summary>Payload for recording a sale of a medicine.</summary>
public class SaleInput
{
    [Required]
    public Guid MedicineId { get; set; }

    [Range(1, int.MaxValue, ErrorMessage = "Quantity sold must be at least 1.")]
    public int QuantitySold { get; set; }
}
