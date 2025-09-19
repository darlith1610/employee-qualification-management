using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace EmployeeQualificationAPI.Models
{
    public class Employee
    {
        public int Id { get; set; }
        [Required(ErrorMessage = "First Name is required")]
        public string FirstName { get; set; }
        public string MiddleName { get; set; }
        [Required(ErrorMessage = "Last Name is required")]
        public string LastName { get; set; }
        public string Gender { get; set; }
        [Required(ErrorMessage = "Birth Date is required")]
        public DateTime? BirthDate { get; set; } // Nullable to match frontend
        public string Email { get; set; }
        public string Note { get; set; }
        public List<EmployeeQualification> EmployeeQualifications { get; set; } = new List<EmployeeQualification>();
    }
}