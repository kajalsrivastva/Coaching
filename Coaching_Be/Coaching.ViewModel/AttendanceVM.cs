using System.ComponentModel.DataAnnotations;

namespace Coaching.ViewModel
{
    public class AttendanceMarkRequestVM
    {
        [Required] public int BatchId { get; set; }
        [Required] public DateTime Date { get; set; }
        [Required] public List<StudentAttendanceVM> Students { get; set; }
    }

    public class StudentAttendanceVM
    {
        [Required] public int EnrollmentId { get; set; }
        [Required] public string Status { get; set; } // Present, Absent, Leave
        public string Remarks { get; set; }
    }

    public class AttendanceResponseVM
    {
        public int Id { get; set; }
        public int BatchId { get; set; }
        public string BatchName { get; set; }
        public int EnrollmentId { get; set; }
        public string StudentName { get; set; }
        public DateTime Date { get; set; }
        public string Status { get; set; }
        public string Remarks { get; set; }
    }

    public class AttendanceListResponse : BaseResponse
    {
        public List<AttendanceResponseVM> ResponseData { get; set; }
    }
}
