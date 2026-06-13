using System.ComponentModel.DataAnnotations;

namespace Coaching.ViewModel
{
    public class StudyMaterialRequestVM
    {
        [Required] public int CourseId { get; set; }
        public int? BatchId { get; set; }
        [Required] public string Title { get; set; }
        public string Description { get; set; }
        public string Type { get; set; } = "PDF";
        public string FileUrl { get; set; }
        public string AccessMode { get; set; } = "Both";
        public int DisplayOrder { get; set; }
        public bool IsPremium { get; set; } = true;
    }

    public class StudyMaterialResponseVM
    {
        public int Id { get; set; }
        public int CourseId { get; set; }
        public string CourseTitle { get; set; }
        public int? BatchId { get; set; }
        public string BatchName { get; set; }
        public string Title { get; set; }
        public string Description { get; set; }
        public string Type { get; set; }
        public string FileUrl { get; set; }
        public string AccessMode { get; set; }
        public int DisplayOrder { get; set; }
        public bool IsPremium { get; set; }
    }

    public class StudyMaterialListResponse : BaseResponse
    {
        public List<StudyMaterialResponseVM> ResponseData { get; set; }
    }
}
