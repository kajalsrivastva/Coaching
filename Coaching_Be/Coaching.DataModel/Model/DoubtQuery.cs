using Coaching.DataModel.Model.Common;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Coaching.DataModel.Model
{
    public class DoubtQuery : BaseDBModel
    {
        [Key]
        public int Id { get; set; }

        public int CourseId { get; set; }

        [ForeignKey(nameof(CourseId))]
        public Course Course { get; set; }

        [Required, MaxLength(200)]
        public string StudentName { get; set; }

        [Required, MaxLength(20)]
        public string Phone { get; set; }

        [MaxLength(100)]
        public string Subject { get; set; }

        [MaxLength(100)]
        public string Topic { get; set; }

        [Required, MaxLength(2000)]
        public string Question { get; set; }

        [MaxLength(50)]
        public string Status { get; set; } = "Pending"; // Pending, Answered

        [MaxLength(2000)]
        public string Answer { get; set; }

        [MaxLength(20)]
        public string Mode { get; set; } = "Online"; // Online, Offline
    }
}
