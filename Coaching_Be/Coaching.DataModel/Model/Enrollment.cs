using Coaching.DataModel.Model.Common;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Coaching.DataModel.Model
{
    public class Enrollment : BaseDBModel
    {
        [Key]
        public int Id { get; set; }

        public int BatchId { get; set; }

        public Batch Batch { get; set; }

        [Required, MaxLength(200)]
        public string StudentName { get; set; }

        [Required, MaxLength(200)]
        public string ParentName { get; set; }

        [Required, MaxLength(20)]
        public string Phone { get; set; }

        [Required, MaxLength(200)]
        public string Email { get; set; }

        [MaxLength(500)]
        public string Address { get; set; }

        [MaxLength(50)]
        public string PreviousClass { get; set; }

        [MaxLength(50)]
        public string Status { get; set; } = "Pending";

        [MaxLength(500)]
        public string AdminRemarks { get; set; }

        [MaxLength(20)]
        public string PaymentMode { get; set; } = "Offline"; // Online, Offline

        [MaxLength(50)]
        public string PaymentStatus { get; set; } = "Pending"; // Pending, Completed, Failed

        [MaxLength(200)]
        public string TransactionId { get; set; }

        public decimal? FeeAmount { get; set; }

        public DateTime? ValidUpto { get; set; }

        // Optional link to registered AppUser
        public int? AppUserId { get; set; }
        
        public AppUsers AppUser { get; set; }
    }
}
