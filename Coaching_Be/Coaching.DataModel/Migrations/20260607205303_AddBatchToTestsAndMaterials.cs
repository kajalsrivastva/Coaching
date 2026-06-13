using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Coaching.DataModel.Migrations
{
    /// <inheritdoc />
    public partial class AddBatchToTestsAndMaterials : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "BatchId",
                table: "StudyMaterials",
                type: "int",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "BatchId",
                table: "MockTests",
                type: "int",
                nullable: true);

            migrationBuilder.CreateIndex(
                name: "IX_StudyMaterials_BatchId",
                table: "StudyMaterials",
                column: "BatchId");

            migrationBuilder.CreateIndex(
                name: "IX_MockTests_BatchId",
                table: "MockTests",
                column: "BatchId");

            migrationBuilder.AddForeignKey(
                name: "FK_MockTests_Batches_BatchId",
                table: "MockTests",
                column: "BatchId",
                principalTable: "Batches",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_StudyMaterials_Batches_BatchId",
                table: "StudyMaterials",
                column: "BatchId",
                principalTable: "Batches",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_MockTests_Batches_BatchId",
                table: "MockTests");

            migrationBuilder.DropForeignKey(
                name: "FK_StudyMaterials_Batches_BatchId",
                table: "StudyMaterials");

            migrationBuilder.DropIndex(
                name: "IX_StudyMaterials_BatchId",
                table: "StudyMaterials");

            migrationBuilder.DropIndex(
                name: "IX_MockTests_BatchId",
                table: "MockTests");

            migrationBuilder.DropColumn(
                name: "BatchId",
                table: "StudyMaterials");

            migrationBuilder.DropColumn(
                name: "BatchId",
                table: "MockTests");
        }
    }
}
