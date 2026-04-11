using System.ComponentModel.DataAnnotations;

namespace Coaching.ViewModel
{
    public class DoubtQueryRequestVM
    {
        [Required] public int CourseId { get; set; }
        [Required] public string StudentName { get; set; }
        [Required, Phone] public string Phone { get; set; }
        public string Subject { get; set; }
        public string Topic { get; set; }
        [Required] public string Question { get; set; }
        public string Mode { get; set; } = "Online";
    }

    public class DoubtAnswerVM
    {
        [Required] public int DoubtId { get; set; }
        [Required] public string Answer { get; set; }
    }

    public class DoubtQueryResponseVM
    {
        public int Id { get; set; }
        public int CourseId { get; set; }
        public string CourseTitle { get; set; }
        public string StudentName { get; set; }
        public string Phone { get; set; }
        public string Subject { get; set; }
        public string Topic { get; set; }
        public string Question { get; set; }
        public string Status { get; set; }
        public string Answer { get; set; }
        public string Mode { get; set; }
        public DateTime CreatedDate { get; set; }
    }

    public class DoubtQueryListResponse : BaseResponse
    {
        public List<DoubtQueryResponseVM> ResponseData { get; set; }
    }
}
