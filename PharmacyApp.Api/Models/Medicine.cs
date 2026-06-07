using System.ComponentModel.DataAnnotations;

namespace PharmacyApp.Api.Models;

/// <summary>
/// A medicine item tracked by the pharmacy.
/// </summary>
public class Medicine
{
    public Guid Id { get; set; }

    [Required]
    [StringLength(200, MinimumLength = 1)]
    public string FullName { get; set; } = string.Empty;

    public string? Notes { get; set; }

    [Required]
    public DateOnly ExpiryDate { get; set; }

    [Range(0, int.MaxValue, ErrorMessage = "Quantity cannot be negative.")]
    public int Quantity { get; set; }

    [Range(0, double.MaxValue, ErrorMessage = "Price cannot be negative.")]
    public decimal Price { get; set; }

    [Required]
    [StringLength(200, MinimumLength = 1)]
    public string Brand { get; set; } = string.Empty;
}
