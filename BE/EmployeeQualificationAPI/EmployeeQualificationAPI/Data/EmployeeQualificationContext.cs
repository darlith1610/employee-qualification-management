using Microsoft.EntityFrameworkCore;
using EmployeeQualificationAPI.Models;

namespace EmployeeQualificationAPI.Data
{
    public class EmployeeQualificationContext : DbContext
    {
        public DbSet<Employee> Employees { get; set; }
        public DbSet<Qualification> Qualifications { get; set; }
        public DbSet<EmployeeQualification> EmployeeQualifications { get; set; }

        public EmployeeQualificationContext(DbContextOptions<EmployeeQualificationContext> options)
            : base(options)
        {
        }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<EmployeeQualification>()
                .HasKey(eq => eq.Id);

            modelBuilder.Entity<EmployeeQualification>()
                .HasOne(eq => eq.Employee)
                .WithMany(e => e.EmployeeQualifications)
                .HasForeignKey(eq => eq.EmployeeId);

            modelBuilder.Entity<EmployeeQualification>()
                .HasOne(eq => eq.Qualification)
                .WithMany(q => q.EmployeeQualifications)
                .HasForeignKey(eq => eq.QualificationId);
        }
    }
}