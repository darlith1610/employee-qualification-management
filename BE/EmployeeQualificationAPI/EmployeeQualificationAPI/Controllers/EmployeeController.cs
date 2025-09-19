using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using EmployeeQualificationAPI.Data;
using EmployeeQualificationAPI.Models;
using Microsoft.Extensions.Logging;

namespace EmployeeQualificationAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EmployeesController : ControllerBase
    {
        private readonly EmployeeQualificationContext _context;
        private readonly ILogger<EmployeesController> _logger;

        public EmployeesController(EmployeeQualificationContext context, ILogger<EmployeesController> logger)
        {
            _context = context;
            _logger = logger;
        }

        // GET: api/Employees
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Employee>>> GetEmployees()
        {
            try
            {
                var employees = await _context.Employees
                    .Include(e => e.EmployeeQualifications)
                    .ThenInclude(eq => eq.Qualification)
                    .ToListAsync();
                _logger.LogInformation("Fetched {Count} employees", employees.Count);
                return employees;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error fetching employees");
                return StatusCode(500, "Internal server error");
            }
        }

        // GET: api/Employees/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Employee>> GetEmployee(int id)
        {
            try
            {
                var employee = await _context.Employees
                    .Include(e => e.EmployeeQualifications)
                    .ThenInclude(eq => eq.Qualification)
                    .FirstOrDefaultAsync(e => e.Id == id);

                if (employee == null)
                {
                    return NotFound();
                }

                _logger.LogInformation("Fetched employee with id {Id}", id);
                return employee;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, $"Error fetching employee with id {id}");
                return StatusCode(500, "Internal server error");
            }
        }

        // POST: api/Employees
        [HttpPost]
        public async Task<ActionResult<Employee>> PostEmployee(Employee employee)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                _context.Employees.Add(employee);
                await _context.SaveChangesAsync();

                _logger.LogInformation("Created employee with id {Id}", employee.Id);
                return CreatedAtAction("GetEmployee", new { id = employee.Id }, employee);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error creating employee");
                return StatusCode(500, "Internal server error");
            }
        }

        // PUT: api/Employees/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutEmployee(int id, Employee employee)
        {
            try
            {
                if (id != employee.Id || !ModelState.IsValid)
                {
                    return BadRequest();
                }

                _context.Entry(employee).State = EntityState.Modified;

                await _context.SaveChangesAsync();
                _logger.LogInformation("Updated employee with id {Id}", id);
                return NoContent();
            }
            catch (DbUpdateConcurrencyException ex)
            {
                _logger.LogError(ex, $"Concurrency error updating employee with id {id}");
                if (!EmployeeExists(id))
                {
                    return NotFound();
                }
                return StatusCode(500, "Concurrency error");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, $"Error updating employee with id {id}");
                return StatusCode(500, "Internal server error");
            }
        }

        // DELETE: api/Employees/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteEmployee(int id)
        {
            try
            {
                var employee = await _context.Employees.FindAsync(id);
                if (employee == null)
                {
                    return NotFound();
                }

                _context.Employees.Remove(employee);
                await _context.SaveChangesAsync();

                _logger.LogInformation("Deleted employee with id {Id}", id);
                return NoContent();
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, $"Error deleting employee with id {id}");
                return StatusCode(500, "Internal server error");
            }
        }

        // POST: api/Employees/5/Qualifications
        [HttpPost("{employeeId}/Qualifications")]
        public async Task<ActionResult<EmployeeQualification>> AddQualification(int employeeId, EmployeeQualification employeeQualification)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                var employee = await _context.Employees.FindAsync(employeeId);
                if (employee == null)
                {
                    return NotFound();
                }

                employeeQualification.EmployeeId = employeeId;
                _context.EmployeeQualifications.Add(employeeQualification);
                await _context.SaveChangesAsync();

                _logger.LogInformation("Added qualification with id {Id} for employee id {EmployeeId}", employeeQualification.Id, employeeId);
                return CreatedAtAction("GetEmployeeQualification", new { id = employeeQualification.Id, controller = "EmployeeQualification" }, employeeQualification);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, $"Error adding qualification for employee id {employeeId}");
                return StatusCode(500, "Internal server error");
            }
        }

        private bool EmployeeExists(int id)
        {
            return _context.Employees.Any(e => e.Id == id);
        }
    }
}