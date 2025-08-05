using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using pz3_2_asp.Server.Models;

[Route("api/[controller]")]
[ApiController]
public class KursantsController : ControllerBase
{
    private readonly KursantDbContext _context;

    public KursantsController(KursantDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Kursant>>> GetKursants() =>
        await _context.Kursants.ToListAsync();

    [HttpPost]
    public async Task<ActionResult<Kursant>> PostKursant(Kursant kursant)
    {
        kursant.CreatedAt = DateTime.Now;
        _context.Kursants.Add(kursant);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetKursants), new { id = kursant.Id }, kursant);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> PutKursant(int id, Kursant kursant)
    {
        var existingKursant = await _context.Kursants.FindAsync(id);
        if (existingKursant == null) return NotFound();

        existingKursant.Name = kursant.Name;
        existingKursant.Age = kursant.Age;
        existingKursant.MilitaryRank = kursant.MilitaryRank;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (Exception ex)
        {
            return StatusCode(500, $"Помилка оновлення: {ex.Message}");
        }

        return NoContent();
    }


    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteKursant(int id)
    {
        var kursant = await _context.Kursants.FindAsync(id);
        if (kursant == null) return NotFound();
        _context.Kursants.Remove(kursant);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}