using Coaching.ViewModel;

namespace Coaching.Repositories.Abstract
{
    public interface IMockTestRepository
    {
        Task<List<MockTestResponseVM>> GetAllTests();
        Task<List<MockTestResponseVM>> GetTestsByCourseId(int courseId);
        Task<MockTestResponseVM> GetTestById(int id);
        Task<bool> CreateTest(MockTestRequestVM request, string adminUserId);
        Task<bool> UpdateTest(int id, EditMockTestVM request, string adminUserId);
        Task<bool> DeleteTest(int id, string adminUserId);
        
        Task<bool> AddQuestions(int testId, List<TestQuestionRequestVM> questions, string adminUserId);
        Task<bool> UpdateQuestion(int questionId, TestQuestionRequestVM request, string adminUserId);
        Task<bool> DeleteQuestion(int questionId, string adminUserId);
        Task<List<TestQuestionResponseVM>> GetTestQuestions(int testId);

        Task<TestAttemptResponseVM> StartTest(int testId, string appUserId);
        Task<TestAttemptResponseVM> SubmitTest(SubmitTestRequestVM request, string appUserId);
        Task<List<TestAttemptResponseVM>> GetMyAttempts(string appUserId);
        Task<List<TestAttemptResponseVM>> GetAllAttempts();
    }
}
