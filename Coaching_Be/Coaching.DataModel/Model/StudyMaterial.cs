using Coaching.DataModel.Model.Common;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Coaching.DataModel.Model
{
    public class StudyMaterial : BaseDBModel
    {
        [Key]
        public int Id { get; set; }

        public int CourseId { get; set; }

        [ForeignKey(nameof(CourseId))]
        public Course Course { get; set; }

        public int? BatchId { get; set; }

        [ForeignKey(nameof(BatchId))]
        public Batch Batch { get; set; }

        [Required, MaxLength(300)]
        public string Title { get; set; }

        [MaxLength(500)]
        public string Description { get; set; }

        [MaxLength(50)]
        public string Type { get; set; } = "PDF"; // PDF, Video, Link, Notes

        [MaxLength(500)]
        public string FileUrl { get; set; }

        [MaxLength(20)]
        public string AccessMode { get; set; } = "Both"; // Online, Offline, Both

        public int DisplayOrder { get; set; } = 0;

        public bool IsPremium { get; set; } = true; // true = Locked for non-admitted students, false = Free for everyone
    }
}
