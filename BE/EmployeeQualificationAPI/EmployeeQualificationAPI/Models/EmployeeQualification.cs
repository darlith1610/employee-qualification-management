using System;
using System.ComponentModel.DataAnnotations;

namespace EmployeeQualificationAPI.Models
{
    public class EmployeeQualification
    {
        public int Id { get; set; }
        public int EmployeeId { get; set; }
        public int QualificationId { get; set; }
        [Required(ErrorMessage = "Institution is required")]
        public string Institution { get; set; }
        public string City { get; set; }
        public DateTime? ValidFrom { get; set; }
        public DateTime? ValidTo { get; set; }
        public string Note { get; set; }
        public Employee Employee { get; set; }
        public Qualification Qualification { get; set; }
        public bool IsValid => ValidTo.HasValue && ValidTo >= DateTime.Today;
    }
}