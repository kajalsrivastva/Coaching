using Coaching.DataModel.Model.Common;
using System.ComponentModel.DataAnnotations;

namespace Coaching.DataModel.Model
{
    public class Testimonial : BaseDBModel
    {
        [Key]
        public int Id { get; set; }

        [MaxLength(200)]
        public string? StudentName { get; set; }

        [MaxLength(100)]
        public string? ClassYear { get; set; }

        public string? PhysicsScore { get; set; }
        public string? MathScore { get; set; }
        public string? TotalScore { get; set; }

        [MaxLength(500)]
        public string? ImageUrl { get; set; }

        [MaxLength(1000)]
        public string Content { get; set; }

        public int? Rating { get; set; } = 5;

        public int? DisplayOrder { get; set; } 

        public bool? IsFeatured { get; set; } = false;
    }
}
