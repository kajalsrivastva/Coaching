using System.ComponentModel.DataAnnotations;

namespace Coaching.ViewModel
{
    public class CourseRequestVM
    {
        [Required] public string Title { get; set; }
        public string Description { get; set; }
        public string ShortDescription { get; set; }
        [Required] public string Subject { get; set; }
        [Required] public string ClassName { get; set; }
        public decimal Fee { get; set; }
        public string Duration { get; set; }
        public int TotalSeats { get; set; }
        public string BadgeText { get; set; }
        public int DisplayOrder { get; set; }
    }

    public class CourseResponseVM
    {
        public int Id { get; set; }
        public string Title { get; set; }
        public string Description { get; set; }
        public string ShortDescription { get; set; }
        public string Subject { get; set; }
        public string ClassName { get; set; }
        public decimal Fee { get; set; }
        public string Duration { get; set; }
        public int TotalSeats { get; set; }
        public string BadgeText { get; set; }
        public int DisplayOrder { get; set; }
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
