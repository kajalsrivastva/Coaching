using Coaching.DataModel.Model.Common;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Coaching.DataModel.Model
{
    [Table("MockTests")]
    public class MockTest : BaseDBModel
    {
        [Key]
        public int Id { get; set; }
        [Required]
        public int CourseId { get; set; }
        
        [ForeignKey("CourseId")]
        public virtual Course Course { get; set; }

        public int? BatchId { get; set; }

        [ForeignKey("BatchId")]
        public virtual Batch Batch { get; set; }

        [Required]
        public string Title { get; set; }

        public string Description { get; set; }

        [Required]
        public int DurationMinutes { get; set; }

        public int TotalMarks { get; set; }

        public int PassingMarks { get; set; }
    }
}
