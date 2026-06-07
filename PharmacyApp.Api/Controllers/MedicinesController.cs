using Microsoft.AspNetCore.Mvc;
using PharmacyApp.Api.Models;
using PharmacyApp.Api.Services;

namespace PharmacyApp.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MedicinesController : ControllerBase
{
    private readonly IMedicineService _service;

    public MedicinesController(IMedicineService service)
    {
        _service = service;
    }

    /// <summary>List medicines, optionally filtered by name (search).</summary>
    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<Medicine>>> GetAll([FromQuery] string? search)
    {
        var medicines = await _service.GetAllAsync(search);
        return Ok(medicines);
    }

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<Medicine>> GetById(Guid id)
    {
        var medicine = await _service.GetByIdAsync(id);
        return medicine is null ? NotFound() : Ok(medicine);
    }

    [HttpPost]
    public async Task<ActionResult<Medicine>> Create([FromBody] MedicineInput input)
    {
        if (!ModelState.IsValid)
            return ValidationProblem(ModelState);

        var created = await _service.CreateAsync(input);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }

    [HttpPut("{id:guid}")]
    public async Task<ActionResult<Medicine>> Update(Guid id, [FromBody] MedicineInput input)
    {
        if (!ModelState.IsValid)
            return ValidationProblem(ModelState);

        var updated = await _service.UpdateAsync(id, input);
        return updated is null ? NotFound() : Ok(updated);
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var deleted = await _service.DeleteAsync(id);
        return deleted ? NoContent() : NotFound();
    }
}
