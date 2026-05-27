using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Coaching.DataModel.Migrations
{
    /// <inheritdoc />
    public partial class addcoltestimonialtable : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "BiologyScore",
                table: "Testimonials",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "ChemistryScore",
                table: "Testimonials",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "CustomScoresJson",
                table: "Testimonials",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "EnglishScore",
                table: "Testimonials",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "HindiScore",
                table: "Testimonials",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "SanskritScore",
                table: "Testimonials",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "ScienceScore",
                table: "Testimonials",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "SocialSciScore",
                table: "Testimonials",
                type: "nvarchar(max)",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "BiologyScore",
                table: "Testimonials");

            migrationBuilder.DropColumn(
                name: "ChemistryScore",
                table: "Testimonials");

            migrationBuilder.DropColumn(
                name: "CustomScoresJson",
                table: "Testimonials");

            migrationBuilder.DropColumn(
                name: "EnglishScore",
                table: "Testimonials");

            migrationBuilder.DropColumn(
                name: "HindiScore",
                table: "Testimonials");

            migrationBuilder.DropColumn(
                name: "SanskritScore",
                table: "Testimonials");

            migrationBuilder.DropColumn(
                name: "ScienceScore",
                table: "Testimonials");

            migrationBuilder.DropColumn(
                name: "SocialSciScore",
                table: "Testimonials");
        }
    }
}
