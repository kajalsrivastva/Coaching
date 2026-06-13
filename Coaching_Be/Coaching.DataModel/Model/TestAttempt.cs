using Coaching.DataModel.Model.Common;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Coaching.DataModel.Model
{
    [Table("TestAttempts")]
    public class TestAttempt : BaseDBModel
    {
        [Key]
        public int Id { get; set; }
        [Required]
        public int MockTestId { get; set; }

        [ForeignKey("MockTestId")]
        public virtual MockTest MockTest { get; set; }

        [Required]
        public string AppUserId { get; set; }

        [ForeignKey("AppUserId")]
        public virtual ApplicationUser AppUser { get; set; }

        public int Score { get; set; }

        public DateTime StartedAt { get; set; }
        public DateTime? SubmittedAt { get; set; }

        public int CheatingAttempts { get; set; } = 0;
        public bool IsAutoSubmitted { get; set; } = false;
    }
}
