using System.ComponentModel.DataAnnotations;

namespace Coaching.ViewModel
{
    public class EnrollmentRequestVM
    {
        [Required] public int BatchId { get; set; }
        [Required] public string StudentName { get; set; }
        [Required] public string ParentName { get; set; }
        [Required, Phone] public string Phone { get; set; }
        [Required, EmailAddress] public string Email { get; set; }
        [Required] public string Address { get; set; }
        public string PreviousClass { get; set; }
        public string PaymentMode { get; set; } = "Offline"; // Online, Offline
        public decimal? PaymentAmount { get; set; }
    }

    public class EnrollmentStatusUpdateVM
    {
        [Required] public int EnrollmentId { get; set; }
        [Required] public string Status { get; set; } // Pending, Approved, Rejected
        public string AdminRemarks { get; set; }
    }

    public class EditEnrollmentVM
    {
        [Required] public int BatchId { get; set; }
        [Required] public string StudentName { get; set; }
        [Required] public string ParentName { get; set; }
        [Required, Phone] public string Phone { get; set; }
        [Required, EmailAddress] public string Email { get; set; }
        [Required] public string Address { get; set; }
        public string PreviousClass { get; set; }
    }

    public class EnrollmentResponseVM
    {
        public int Id { get; set; }
        public int BatchId { get; set; }
        public string BatchName { get; set; }
        public string CourseName { get; set; }
        public string CourseClassName { get; set; }
        public string StudentName { get; set; }
        public string ParentName { get; set; }
        public string Phone { get; set; }
        public string Email { get; set; }
        public string Address { get; set; }
        public string PreviousClass { get; set; }
        public string Status { get; set; }
        public string AdminRemarks { get; set; }
        public string PaymentMode { get; set; }
        public string PaymentStatus { get; set; }
        public string TransactionId { get; set; }
        public decimal? FeeAmount { get; set; }
        public DateTime? ValidUpto { get; set; }
        public DateTime CreatedDate { get; set; }
    }

    public class EnrollmentListResponse : BaseResponse
    {
        public List<EnrollmentResponseVM> ResponseData { get; set; }
    }

    public class EnrollmentSingleResponse : BaseResponse
    {
        public EnrollmentResponseVM ResponseData { get; set; }
    }
}
