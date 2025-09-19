using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace EmployeeQualificationAPI.Models
{
    public class Qualification
    {
        public int Id { get; set; }
        [Required(ErrorMessage = "Name is required")]
        public string Name { get; set; }
        public string Code { get; set; }
        public List<EmployeeQualification> EmployeeQualifications { get; set; } = new List<EmployeeQualification>();
    }
}