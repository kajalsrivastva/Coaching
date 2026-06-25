using Coaching.DataModel.Model.Common;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Coaching.DataModel.Model
{
    public class Batch : BaseDBModel
    {
        [Key]
        public int Id { get; set; }

        [Required, MaxLength(200)]
        public string BatchName { get; set; }

        public int CourseId { get; set; }

        public Course Course { get; set; }

        public DateTime StartDate { get; set; }

        public DateTime? EndDate { get; set; }

        public int? TotalSeats { get; set; }

        public int FilledSeats { get; set; } = 0;

        [MaxLength(200)]
        public string Schedule { get; set; } // "Mon-Sat, 7AM-9AM"

        [MaxLength(200)]
        public string LiveClassLink { get; set; } // Google Meet / Zoom link for online

        [MaxLength(100)]
        public string InstructorName { get; set; }

        public DateTime? EnrollmentDeadline { get; set; }

        [MaxLength(50)]
        public string Status { get; set; } = "Upcoming";
    }
}
