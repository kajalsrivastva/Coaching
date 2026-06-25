using System.ComponentModel.DataAnnotations;

namespace Coaching.ViewModel
{
    public class CourseRequestVM
    {
        [Required] public string Title { get; set; }
        public string? Description { get; set; }
        public string? ShortDescription { get; set; }
        public string? Subject { get; set; }
        public string? ClassName { get; set; }
        public decimal? Fee { get; set; }
        public string? FeeType { get; set; } = "One-Time"; // One-Time, Monthly
        public string? Duration { get; set; }
        public string? BadgeText { get; set; }
        public int? DisplayOrder { get; set; }
        public string? Mode { get; set; } = "Both";
        public string? HighlightPoints { get; set; }
        public string? ImageUrl { get; set; }
        public bool IsPublished { get; set; } = true;
        public bool IsComboCourse { get; set; } = false;
    }

    public class CourseResponseVM
    {
        public int Id { get; set; }
        public string Title { get; set; }
        public string Description { get; set; }
        public string ShortDescription { get; set; }
        public string Subject { get; set; }
        public string ClassName { get; set; }
        public decimal? Fee { get; set; }
        public string FeeType { get; set; } = "One-Time"; // One-Time, Monthly
        public string Duration { get; set; }
        public string BadgeText { get; set; }
        public int? DisplayOrder { get; set; }
        public string Mode { get; set; }
        public string HighlightPoints { get; set; }
        public string ImageUrl { get; set; }
        public bool IsPublished { get; set; }
        public bool IsComboCourse { get; set; }
        public List<BatchResponseVM> Batches { get; set; }
    }

    public class CourseListResponse : BaseResponse
    {
        public List<CourseResponseVM> ResponseData { get; set; }
    }

    public class CourseSingleResponse : BaseResponse
    {
        public CourseResponseVM ResponseData { get; set; }
    }
}
