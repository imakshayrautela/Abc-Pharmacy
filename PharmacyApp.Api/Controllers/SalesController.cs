using Microsoft.AspNetCore.Mvc;
using PharmacyApp.Api.Models;
using PharmacyApp.Api.Services;

namespace PharmacyApp.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SalesController : ControllerBase
{
    private readonly ISaleService _service;

    public SalesController(ISaleService service)
    {
        _service = service;
    }

    /// <summary>List all sale records, newest first.</summary>
    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<Sale>>> GetAll()
    {
        var sales = await _service.GetAllAsync();
        return Ok(sales);
    }

    /// <summary>Record a sale of a medicine and decrement its stock.</summary>
    [HttpPost]
    public async Task<ActionResult<Sale>> Create([FromBody] SaleInput input)
    {
        if (!ModelState.IsValid)
            return ValidationProblem(ModelState);

        var result = await _service.RecordSaleAsync(input);
        if (!result.Success)
            return BadRequest(new { error = result.Error });

        return Ok(result.Sale);
    }
}
