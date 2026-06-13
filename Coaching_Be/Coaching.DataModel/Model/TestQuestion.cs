using Coaching.DataModel.Model.Common;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Coaching.DataModel.Model
{
    [Table("TestQuestions")]
    public class TestQuestion : BaseDBModel
    {
        [Key]
        public int Id { get; set; }
        [Required]
        public int MockTestId { get; set; }

        [ForeignKey("MockTestId")]
        public virtual MockTest MockTest { get; set; }

        [Required]
        public string QuestionText { get; set; }

        public string ImageUrl { get; set; }

        [Required]
        public string OptionA { get; set; }
        [Required]
        public string OptionB { get; set; }
        [Required]
        public string OptionC { get; set; }
        [Required]
        public string OptionD { get; set; }

        [Required]
        public string CorrectOption { get; set; } // A, B, C, or D

        public int Marks { get; set; } = 1;
    }
}
