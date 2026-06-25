using Coaching.DataModel.Model.Common;
using System.ComponentModel.DataAnnotations;

namespace Coaching.DataModel.Model
{
    public class Course : BaseDBModel
    {
        [Key]
        public int Id { get; set; }

        [Required, MaxLength(200)]
        public string Title { get; set; }

        [MaxLength(1000)]
        public string Description { get; set; }

        [MaxLength(500)]
        public string ShortDescription { get; set; }

        [MaxLength(200)]
        public string Subject { get; set; }

        public bool IsComboCourse { get; set; } = false;

        [MaxLength(50)]
        public string ClassName { get; set; }

        public decimal? Fee { get; set; }

        [MaxLength(20)]
        public string FeeType { get; set; } = "One-Time"; // One-Time, Monthly

        [MaxLength(200)]
        public string Duration { get; set; }

        [MaxLength(500)]
        public string BadgeText { get; set; }

        public int? DisplayOrder { get; set; }

        [MaxLength(20)]
        public string Mode { get; set; } = "Both"; // Online, Offline, Both

        [MaxLength(1000)]
        public string ImageUrl { get; set; } // Course Thumbnail

        public bool IsPublished { get; set; } = true; // Draft/Publish Status

        [MaxLength(500)]
        public string HighlightPoints { get; set; } // comma-separated: "Live Classes,Recorded Lectures,Study Material"
    }
}
