using Coaching.DataModel.Model.Common;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Coaching.DataModel.Model
{
    [Table("Attendances")]
    public class Attendance : BaseDBModel
    {
        [Key]
        public int Id { get; set; }
        [Required]
        public int BatchId { get; set; }
        
        [ForeignKey("BatchId")]
        public virtual Batch Batch { get; set; }

        [Required]
        public int EnrollmentId { get; set; }

        [ForeignKey("EnrollmentId")]
        public virtual Enrollment Enrollment { get; set; }

        [Required]
        public DateTime Date { get; set; }

        [Required]
        public string Status { get; set; } // Present, Absent, Leave

        public string Remarks { get; set; }
    }
}
