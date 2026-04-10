using Coaching.DataModel.Model.Common;
using System.ComponentModel.DataAnnotations;

namespace Coaching.DataModel.Model
{
    public class ContactQuery : BaseDBModel
    {
        [Key]
        public int Id { get; set; }

        [Required, MaxLength(200)]
        public string Name { get; set; }

        [Required, MaxLength(20)]
        public string Phone { get; set; }

        [MaxLength(500)]
        public string Message { get; set; }

        [MaxLength(50)]
        public string Status { get; set; } = "New"; // New, Contacted, Resolved

        [MaxLength(500)]
        public string AdminNotes { get; set; }
    }
}
