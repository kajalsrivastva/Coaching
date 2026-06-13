using Coaching.Repositories.Abstract;
using Coaching.Services.Abstract;
using Coaching.ViewModel;

namespace Coaching.Services.Concrete
{
    public class MockTestService : IMockTestService
    {
        private readonly IMockTestRepository _mockTestRepository;
        public MockTestService(IMockTestRepository mockTestRepository)
        {
            _mockTestRepository = mockTestRepository;
        }

        public async Task<List<MockTestResponseVM>> GetAllTests()
            => await _mockTestRepository.GetAllTests();

        public async Task<List<MockTestResponseVM>> GetTestsByCourseId(int courseId)
            => await _mockTestRepository.GetTestsByCourseId(courseId);

        public async Task<MockTestResponseVM> GetTestById(int id)
            => await _mockTestRepository.GetTestById(id);

        public async Task<bool> CreateTest(MockTestRequestVM request, string adminUserId)
            => await _mockTestRepository.CreateTest(request, adminUserId);

        public async Task<bool> UpdateTest(int id, EditMockTestVM request, string adminUserId)
            => await _mockTestRepository.UpdateTest(id, request, adminUserId);

        public async Task<bool> DeleteTest(int id, string adminUserId)
            => await _mockTestRepository.DeleteTest(id, adminUserId);

        public async Task<bool> AddQuestions(int testId, List<TestQuestionRequestVM> questions, string adminUserId)
            => await _mockTestRepository.AddQuestions(testId, questions, adminUserId);

        public async Task<bool> UpdateQuestion(int questionId, TestQuestionRequestVM request, string adminUserId)
            => await _mockTestRepository.UpdateQuestion(questionId, request, adminUserId);

        public async Task<bool> DeleteQuestion(int questionId, string adminUserId)
            => await _mockTestRepository.DeleteQuestion(questionId, adminUserId);

        public async Task<List<TestQuestionResponseVM>> GetTestQuestions(int testId)
            => await _mockTestRepository.GetTestQuestions(testId);

        public async Task<TestAttemptResponseVM> StartTest(int testId, string appUserId)
            => await _mockTestRepository.StartTest(testId, appUserId);

        public async Task<TestAttemptResponseVM> SubmitTest(SubmitTestRequestVM request, string appUserId)
            => await _mockTestRepository.SubmitTest(request, appUserId);

        public async Task<List<TestAttemptResponseVM>> GetMyAttempts(string appUserId)
            => await _mockTestRepository.GetMyAttempts(appUserId);

        public async Task<List<TestAttemptResponseVM>> GetAllAttempts()
            => await _mockTestRepository.GetAllAttempts();
    }
}
