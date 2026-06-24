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

        [MaxLength(100)]
        public string Subject { get; set; }

        [MaxLength(50)]
        public string ClassName { get; set; }

        public decimal? Fee { get; set; }

        [MaxLength(20)]
        public string FeeType { get; set; } = "One-Time"; // One-Time, Monthly

        [MaxLength(200)]
        public string Duration { get; set; }

        public int? TotalSeats { get; set; }

        [MaxLength(500)]
        public string BadgeText { get; set; }

        public int? DisplayOrder { get; set; }

        [MaxLength(20)]
        public string Mode { get; set; } = "Both"; // Online, Offline, Both

        [MaxLength(500)]
        public string HighlightPoints { get; set; } // comma-separated: "Live Classes,Recorded Lectures,Study Material"

        [MaxLength(200)]
        public string Schedule { get; set; } // "Mon-Sat, 7AM-9AM"

        [MaxLength(200)]
        public string LiveClassLink { get; set; } // Google Meet / Zoom link for online
    }
}
