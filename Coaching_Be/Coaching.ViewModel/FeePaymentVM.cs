using System.ComponentModel.DataAnnotations;

namespace Coaching.ViewModel
{
    public class FeePaymentRequestVM
    {
        [Required] public int EnrollmentId { get; set; }
        [Required] public decimal Amount { get; set; }
        [Required] public string PaymentMode { get; set; }
        public string TransactionId { get; set; }
        public string FeeMonth { get; set; }
        public string Remarks { get; set; }
    }

    public class FeePaymentResponseVM
    {
        public int Id { get; set; }
        public int EnrollmentId { get; set; }
        public decimal Amount { get; set; }
        public DateTime PaymentDate { get; set; }
        public string PaymentMode { get; set; }
        public string Status { get; set; }
        public string TransactionId { get; set; }
        public string FeeMonth { get; set; }
        public string Remarks { get; set; }
    }

    public class FeePaymentListResponse : BaseResponse
    {
        public List<FeePaymentResponseVM> ResponseData { get; set; }
    }
}
