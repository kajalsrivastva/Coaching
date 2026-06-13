using System.ComponentModel.DataAnnotations;

namespace Coaching.ViewModel
{
    public class MockTestRequestVM
    {
        [Required] public int CourseId { get; set; }
        public int? BatchId { get; set; }
        [Required] public string Title { get; set; }
        public string Description { get; set; }
        [Required] public int DurationMinutes { get; set; }
        [Required] public int TotalMarks { get; set; }
        public int PassingMarks { get; set; }
    }

    public class EditMockTestVM
    {
        [Required] public int CourseId { get; set; }
        public int? BatchId { get; set; }
        [Required] public string Title { get; set; }
        public string Description { get; set; }
        [Required] public int DurationMinutes { get; set; }
        [Required] public int TotalMarks { get; set; }
        public int PassingMarks { get; set; }
    }

    public class TestQuestionRequestVM
    {
        [Required] public string QuestionText { get; set; }
        public string ImageUrl { get; set; }
        [Required] public string OptionA { get; set; }
        [Required] public string OptionB { get; set; }
        [Required] public string OptionC { get; set; }
        [Required] public string OptionD { get; set; }
        [Required] public string CorrectOption { get; set; }
        public int Marks { get; set; } = 1;
    }

    public class SubmitTestRequestVM
    {
        [Required] public int MockTestId { get; set; }
        public Dictionary<int, string> Answers { get; set; } // QuestionId -> SelectedOption
        public int CheatingAttempts { get; set; }
        public bool IsAutoSubmitted { get; set; }
    }

    public class MockTestResponseVM
    {
        public int Id { get; set; }
        public int CourseId { get; set; }
        public string CourseTitle { get; set; }
        public string CourseClassName { get; set; }
        public int? BatchId { get; set; }
        public string BatchName { get; set; }
        public string Title { get; set; }
        public string Description { get; set; }
        public int DurationMinutes { get; set; }
        public int TotalMarks { get; set; }
        public int PassingMarks { get; set; }
    }

    public class TestQuestionResponseVM
    {
        public int Id { get; set; }
        public int MockTestId { get; set; }
        public string QuestionText { get; set; }
        public string ImageUrl { get; set; }
        public string OptionA { get; set; }
        public string OptionB { get; set; }
        public string OptionC { get; set; }
        public string OptionD { get; set; }
        public int Marks { get; set; }
    }

    public class TestAttemptResponseVM
    {
        public int Id { get; set; }
        public int MockTestId { get; set; }
        public string TestTitle { get; set; }
        public int Score { get; set; }
        public int TotalMarks { get; set; }
        public int PassingMarks { get; set; }
        public DateTime StartedAt { get; set; }
        public DateTime? SubmittedAt { get; set; }
        public int CheatingAttempts { get; set; }
        public bool IsAutoSubmitted { get; set; }
        public string StudentName { get; set; }
        public string StudentEmail { get; set; }
        public bool IsPassed { get; set; }
    }

    public class MockTestListResponse : BaseResponse { public List<MockTestResponseVM> ResponseData { get; set; } }
    public class TestQuestionListResponse : BaseResponse { public List<TestQuestionResponseVM> ResponseData { get; set; } }
    public class TestAttemptListResponse : BaseResponse { public List<TestAttemptResponseVM> ResponseData { get; set; } }
    public class TestAttemptSingleResponse : BaseResponse { public TestAttemptResponseVM ResponseData { get; set; } }
}
