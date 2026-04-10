using System.ComponentModel.DataAnnotations;

namespace Coaching.ViewModel
{
    public class TestimonialRequestVM
    {
        [Required] public string StudentName { get; set; }
        public string ClassYear { get; set; }
        public string Score { get; set; }
        [Required] public string Content { get; set; }
        public int Rating { get; set; } = 5;
        public int DisplayOrder { get; set; }
        public bool IsFeatured { get; set; }
    }

    public class TestimonialResponseVM
    {
        public int Id { get; set; }
        public string StudentName { get; set; }
        public string ClassYear { get; set; }
        public string Score { get; set; }
        public string Content { get; set; }
        public int Rating { get; set; }
        public int DisplayOrder { get; set; }
        public bool IsFeatured { get; set; }
    }

    public class TestimonialListResponse : BaseResponse
    {
        public List<TestimonialResponseVM> ResponseData { get; set; }
    }
}
