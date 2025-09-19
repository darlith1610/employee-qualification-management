using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using EmployeeQualificationAPI.Data;
using EmployeeQualificationAPI.Models;

namespace EmployeeQualificationAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EmployeeQualificationController : ControllerBase
    {
        private readonly EmployeeQualificationContext _context;

        public EmployeeQualificationController(EmployeeQualificationContext context)
        {
            _context = context;
        }

        // GET: api/EmployeeQualifications
        [HttpGet]
        public async Task<ActionResult<IEnumerable<EmployeeQualification>>> GetEmployeeQualifications()
        {
            return await _context.EmployeeQualifications.ToListAsync();
        }

        // GET: api/EmployeeQualifications/5
        [HttpGet("{id}")]
        public async Task<ActionResult<EmployeeQualification>> GetEmployeeQualification(int id)
        {
            var employeeQualification = await _context.EmployeeQualifications
                .Include(eq => eq.Employee)
                .Include(eq => eq.Qualification)
                .FirstOrDefaultAsync(eq => eq.Id == id);

            if (employeeQualification == null)
            {
                return NotFound();
            }

            return employeeQualification;
        }

        // POST: api/EmployeeQualifications
        [HttpPost]
        public async Task<ActionResult<EmployeeQualification>> PostEmployeeQualification(EmployeeQualification employeeQualification)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            _context.EmployeeQualifications.Add(employeeQualification);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetEmployeeQualification", new { id = employeeQualification.Id }, employeeQualification);
        }

        // PUT: api/EmployeeQualifications/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutEmployeeQualification(int id, EmployeeQualification employeeQualification)
        {
            if (id != employeeQualification.Id || !ModelState.IsValid)
            {
                return BadRequest();
            }

            _context.Entry(employeeQualification).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!EmployeeQualificationExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // DELETE: api/EmployeeQualifications/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteEmployeeQualification(int id)
        {
            var employeeQualification = await _context.EmployeeQualifications.FindAsync(id);
            if (employeeQualification == null)
            {
                return NotFound();
            }

            _context.EmployeeQualifications.Remove(employeeQualification);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool EmployeeQualificationExists(int id)
        {
            return _context.EmployeeQualifications.Any(eq => eq.Id == id);
        }
    }
}