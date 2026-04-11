using System.ComponentModel.DataAnnotations;

namespace Coaching.ViewModel
{
    public class StudyMaterialRequestVM
    {
        [Required] public int CourseId { get; set; }
        [Required] public string Title { get; set; }
        public string Description { get; set; }
        public string Type { get; set; } = "PDF";
        public string FileUrl { get; set; }
        public string AccessMode { get; set; } = "Both";
        public int DisplayOrder { get; set; }
    }

    public class StudyMaterialResponseVM
    {
        public int Id { get; set; }
        public int CourseId { get; set; }
        public string CourseTitle { get; set; }
        public string Title { get; set; }
        public string Description { get; set; }
        public string Type { get; set; }
        public string FileUrl { get; set; }
        public string AccessMode { get; set; }
        public int DisplayOrder { get; set; }
    }

    public class StudyMaterialListResponse : BaseResponse
    {
        public List<StudyMaterialResponseVM> ResponseData { get; set; }
    }
}
