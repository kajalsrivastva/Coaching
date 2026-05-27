
using Microsoft.AspNetCore.Http;
using System.ComponentModel.DataAnnotations;

namespace Coaching.ViewModel
{
    public class TestimonialRequestVM
    {
        public string? StudentName { get; set; }
        public string? ClassYear { get; set; }
        public string? PhysicsScore { get; set; }
        public string? MathScore { get; set; }
        public string? TotalScore { get; set; }
        public string? ChemistryScore { get; set; }
        public string? BiologyScore { get; set; }
        public string? EnglishScore { get; set; }
        public string? HindiScore { get; set; }
        public string? ScienceScore { get; set; }
        public string? SocialSciScore { get; set; }
        public string? SanskritScore { get; set; }
        public string? CustomScoresJson { get; set; }
        public string? Content { get; set; }
        public int? Rating { get; set; } = 5;
        public int? DisplayOrder { get; set; } = 0;
        public bool? IsFeatured { get; set; } = false;
        public IFormFile? Photo { get; set; }
    }

    public class TestimonialResponseVM
    {
        public int Id { get; set; }
        public string StudentName { get; set; }
        public string ClassYear { get; set; }
        public string? PhysicsScore { get; set; }
        public string? MathScore { get; set; }
        public string? TotalScore { get; set; }
        public string? ChemistryScore { get; set; }
        public string? BiologyScore { get; set; }
        public string? EnglishScore { get; set; }
        public string? HindiScore { get; set; }
        public string? ScienceScore { get; set; }
        public string? SocialSciScore { get; set; }
        public string? SanskritScore { get; set; }
        public string? CustomScoresJson { get; set; }
        public string? ImageUrl { get; set; }
        public string Content { get; set; }
        public int? Rating { get; set; }
        public int? DisplayOrder { get; set; }
        public bool? IsFeatured { get; set; }
    }

    public class TestimonialListResponse : BaseResponse
    {
        public List<TestimonialResponseVM> ResponseData { get; set; }
    }
}
