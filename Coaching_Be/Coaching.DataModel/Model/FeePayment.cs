using Coaching.DataModel.Model.Common;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Coaching.DataModel.Model
{
    public class FeePayment : BaseDBModel
    {
        [Key]
        public int Id { get; set; }

        public int EnrollmentId { get; set; }

        [ForeignKey("EnrollmentId")]
        public virtual Enrollment Enrollment { get; set; }

        [Required]
        [Column(TypeName = "decimal(18,2)")]
        public decimal Amount { get; set; }

        public DateTime PaymentDate { get; set; }

        [MaxLength(50)]
        public string PaymentMode { get; set; } // Online, Cash, Bank Transfer, UPI

        [MaxLength(50)]
        public string Status { get; set; } // Pending, Completed, Failed

        [MaxLength(200)]
        public string TransactionId { get; set; }

        [MaxLength(50)]
        public string FeeMonth { get; set; } // "April 2024", or null if one-time

        [MaxLength(500)]
        public string Remarks { get; set; }
    }
}
