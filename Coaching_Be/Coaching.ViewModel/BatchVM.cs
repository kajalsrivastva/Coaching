using System.ComponentModel.DataAnnotations;

namespace Coaching.ViewModel
{
    public class BatchRequestVM
    {
        [Required] public string BatchName { get; set; }
        [Required] public int CourseId { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime? EndDate { get; set; }
        public int? TotalSeats { get; set; }
        public string? Status { get; set; } = "Upcoming";
        public string? Schedule { get; set; }
        public string? LiveClassLink { get; set; }
        public string? InstructorName { get; set; }
        public DateTime? EnrollmentDeadline { get; set; }
    }

    public class BatchResponseVM
    {
        public int Id { get; set; }
        public string BatchName { get; set; }
        public int CourseId { get; set; }
        public string CourseName { get; set; }
        public string CourseClassName { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime? EndDate { get; set; }
        public int? TotalSeats { get; set; }
        public int FilledSeats { get; set; }
        public int? AvailableSeats => TotalSeats - FilledSeats;
        public string Status { get; set; }
        public string Schedule { get; set; }
        public string LiveClassLink { get; set; }
        public string InstructorName { get; set; }
        public DateTime? EnrollmentDeadline { get; set; }
    }

    public class BatchListResponse : BaseResponse
    {
        public List<BatchResponseVM> ResponseData { get; set; }
    }

    public class BatchSingleResponse : BaseResponse
    {
        public BatchResponseVM ResponseData { get; set; }
    }
}
