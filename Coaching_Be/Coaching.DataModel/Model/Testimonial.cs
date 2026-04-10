using Coaching.DataModel.Model.Common;
using System.ComponentModel.DataAnnotations;

namespace Coaching.DataModel.Model
{
    public class Testimonial : BaseDBModel
    {
        [Key]
        public int Id { get; set; }

        [Required, MaxLength(200)]
        public string StudentName { get; set; }

        [MaxLength(100)]
        public string ClassYear { get; set; }  // "Class 12th, 2025"

        [MaxLength(100)]
        public string Score { get; set; }      // "Physics: 95/100"

        [MaxLength(1000)]
        public string Content { get; set; }

        public int Rating { get; set; } = 5;   // 1-5

        public int DisplayOrder { get; set; } = 0;

        public bool IsFeatured { get; set; } = false;
    }
}
