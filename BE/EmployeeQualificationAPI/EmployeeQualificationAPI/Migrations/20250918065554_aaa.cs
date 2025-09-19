using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace EmployeeQualificationAPI.Migrations
{
    /// <inheritdoc />
    public partial class aaa : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_EmployeeQualifications_Qualifications_QualificationId",
                table: "EmployeeQualifications");

            migrationBuilder.AddForeignKey(
                name: "FK_EmployeeQualifications_Qualifications_QualificationId",
                table: "EmployeeQualifications",
                column: "QualificationId",
                principalTable: "Qualifications",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_EmployeeQualifications_Qualifications_QualificationId",
                table: "EmployeeQualifications");

            migrationBuilder.AddForeignKey(
                name: "FK_EmployeeQualifications_Qualifications_QualificationId",
                table: "EmployeeQualifications",
                column: "QualificationId",
                principalTable: "Qualifications",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
