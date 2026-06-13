using Coaching.DataModel.Data;
using Coaching.DataModel.Model;
using Coaching.Repositories.Abstract;
using Coaching.ViewModel;
using Microsoft.EntityFrameworkCore;

namespace Coaching.Repositories.Concrete
{
    public class MockTestRepository : IMockTestRepository
    {
        private readonly ApplicationDbContext _context;
        public MockTestRepository(ApplicationDbContext context) => _context = context;

        public async Task<List<MockTestResponseVM>> GetAllTests()
        {
            return await _context.MockTests
                .Where(m => m.IsActive)
                .Select(m => new MockTestResponseVM
                {
                    Id = m.Id,
                    CourseId = m.CourseId,
                    CourseTitle = m.Course.Title,
                    CourseClassName = m.Course.ClassName,
                    BatchId = m.BatchId,
                    BatchName = m.Batch != null ? m.Batch.BatchName : null,
                    Title = m.Title,
                    Description = m.Description,
                    DurationMinutes = m.DurationMinutes,
                    TotalMarks = m.TotalMarks
                }).ToListAsync();
        }

        public async Task<List<MockTestResponseVM>> GetTestsByCourseId(int courseId)
        {
            return await _context.MockTests
                .Where(m => m.CourseId == courseId && m.IsActive)
                .Select(m => new MockTestResponseVM
                {
                    Id = m.Id,
                    CourseId = m.CourseId,
                    CourseTitle = m.Course.Title,
                    CourseClassName = m.Course.ClassName,
                    BatchId = m.BatchId,
                    BatchName = m.Batch != null ? m.Batch.BatchName : null,
                    Title = m.Title,
                    Description = m.Description,
                    DurationMinutes = m.DurationMinutes,
                    TotalMarks = m.TotalMarks
                }).ToListAsync();
        }

        public async Task<MockTestResponseVM> GetTestById(int id)
        {
            return await _context.MockTests
                .Where(m => m.Id == id && m.IsActive)
                .Select(m => new MockTestResponseVM
                {
                    Id = m.Id,
                    CourseId = m.CourseId,
                    CourseTitle = m.Course.Title,
                    CourseClassName = m.Course.ClassName,
                    BatchId = m.BatchId,
                    BatchName = m.Batch != null ? m.Batch.BatchName : null,
                    Title = m.Title,
                    Description = m.Description,
                    DurationMinutes = m.DurationMinutes,
                    TotalMarks = m.TotalMarks
                }).FirstOrDefaultAsync();
        }

        public async Task<bool> CreateTest(MockTestRequestVM request, string adminUserId)
        {
            var test = new MockTest
            {
                CourseId = request.CourseId,
                BatchId = request.BatchId,
                Title = request.Title,
                Description = request.Description,
                DurationMinutes = request.DurationMinutes,
                TotalMarks = request.TotalMarks,
                PassingMarks = request.PassingMarks,
                CreatedDate = DateTime.UtcNow,
                CreatedUserId = adminUserId,
                IsActive = true
            };
            _context.MockTests.Add(test);
            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<bool> UpdateTest(int id, EditMockTestVM request, string adminUserId)
        {
            var test = await _context.MockTests.FirstOrDefaultAsync(m => m.Id == id && m.IsActive);
            if (test == null) return false;

            test.CourseId = request.CourseId;
            test.BatchId = request.BatchId;
            test.Title = request.Title;
            test.Description = request.Description;
            test.DurationMinutes = request.DurationMinutes;
            test.TotalMarks = request.TotalMarks;
            test.PassingMarks = request.PassingMarks;
            test.ModifiedUserId = adminUserId;
            test.ModifiedDate = DateTime.UtcNow;

            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<bool> DeleteTest(int id, string adminUserId)
        {
            var test = await _context.MockTests.FirstOrDefaultAsync(m => m.Id == id && m.IsActive);
            if (test == null) return false;

            test.IsActive = false;
            test.ModifiedUserId = adminUserId;
            test.ModifiedDate = DateTime.UtcNow;

            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<bool> AddQuestions(int testId, List<TestQuestionRequestVM> questions, string adminUserId)
        {
            var test = await _context.MockTests.FirstOrDefaultAsync(m => m.Id == testId && m.IsActive);
            if (test == null) return false;

            foreach (var q in questions)
            {
                _context.TestQuestions.Add(new TestQuestion
                {
                    MockTestId = testId,
                    QuestionText = q.QuestionText,
                    ImageUrl = q.ImageUrl,
                    OptionA = q.OptionA,
                    OptionB = q.OptionB,
                    OptionC = q.OptionC,
                    OptionD = q.OptionD,
                    CorrectOption = q.CorrectOption,
                    Marks = q.Marks,
                    CreatedDate = DateTime.UtcNow,
                    CreatedUserId = adminUserId,
                    IsActive = true
                });
            }
            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<bool> UpdateQuestion(int questionId, TestQuestionRequestVM request, string adminUserId)
        {
            var question = await _context.TestQuestions.FirstOrDefaultAsync(q => q.Id == questionId && q.IsActive);
            if (question == null) return false;

            question.QuestionText = request.QuestionText;
            question.ImageUrl = request.ImageUrl;
            question.OptionA = request.OptionA;
            question.OptionB = request.OptionB;
            question.OptionC = request.OptionC;
            question.OptionD = request.OptionD;
            question.CorrectOption = request.CorrectOption;
            question.Marks = request.Marks;
            question.ModifiedDate = DateTime.UtcNow;
            question.ModifiedUserId = adminUserId;

            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<bool> DeleteQuestion(int questionId, string adminUserId)
        {
            var question = await _context.TestQuestions.FirstOrDefaultAsync(q => q.Id == questionId && q.IsActive);
            if (question == null) return false;

            question.IsActive = false;
            question.ModifiedDate = DateTime.UtcNow;
            question.ModifiedUserId = adminUserId;

            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<List<TestQuestionResponseVM>> GetTestQuestions(int testId)
        {
            return await _context.TestQuestions
                .Where(q => q.MockTestId == testId && q.IsActive)
                .Select(q => new TestQuestionResponseVM
                {
                    Id = q.Id,
                    MockTestId = q.MockTestId,
                    QuestionText = q.QuestionText,
                    ImageUrl = q.ImageUrl,
                    OptionA = q.OptionA,
                    OptionB = q.OptionB,
                    OptionC = q.OptionC,
                    OptionD = q.OptionD,
                    Marks = q.Marks
                }).ToListAsync();
        }

        public async Task<TestAttemptResponseVM> StartTest(int testId, string appUserId)
        {
            var test = await _context.MockTests.FirstOrDefaultAsync(m => m.Id == testId);
            if (test == null) return null;

            // Check for existing unsubmitted attempt
            var existingAttempt = await _context.TestAttempts
                .FirstOrDefaultAsync(a => a.MockTestId == testId && a.AppUserId == appUserId && a.SubmittedAt == null);

            if (existingAttempt != null)
            {
                return new TestAttemptResponseVM
                {
                    Id = existingAttempt.Id,
                    MockTestId = existingAttempt.MockTestId,
                    TestTitle = test.Title,
                    Score = existingAttempt.Score,
                    TotalMarks = test.TotalMarks,
                    StartedAt = existingAttempt.StartedAt,
                    SubmittedAt = null
                };
            }

            var attempt = new TestAttempt
            {
                MockTestId = testId,
                AppUserId = appUserId,
                Score = 0,
                StartedAt = DateTime.UtcNow,
                CreatedDate = DateTime.UtcNow,
                CreatedUserId = appUserId,
                IsActive = true
            };

            _context.TestAttempts.Add(attempt);
            await _context.SaveChangesAsync();

            return new TestAttemptResponseVM
            {
                Id = attempt.Id,
                MockTestId = attempt.MockTestId,
                TestTitle = test.Title,
                Score = attempt.Score,
                TotalMarks = test.TotalMarks,
                StartedAt = attempt.StartedAt,
                SubmittedAt = null
            };
        }

        public async Task<TestAttemptResponseVM> SubmitTest(SubmitTestRequestVM request, string appUserId)
        {
            var attempt = await _context.TestAttempts.Include(a => a.MockTest)
                .FirstOrDefaultAsync(a => a.MockTestId == request.MockTestId && a.AppUserId == appUserId && a.SubmittedAt == null);

            if (attempt == null) return null;

            // Calculate score
            int score = 0;
            var questions = await _context.TestQuestions.Where(q => q.MockTestId == request.MockTestId && q.IsActive).ToListAsync();
            
            foreach (var q in questions)
            {
                if (request.Answers.ContainsKey(q.Id))
                {
                    if (request.Answers[q.Id] == q.CorrectOption)
                    {
                        score += q.Marks;
                    }
                }
            }

            attempt.Score = score;
            attempt.SubmittedAt = DateTime.UtcNow;
            attempt.CheatingAttempts = request.CheatingAttempts;
            attempt.IsAutoSubmitted = request.IsAutoSubmitted;

            await _context.SaveChangesAsync();

            return new TestAttemptResponseVM
            {
                Id = attempt.Id,
                MockTestId = attempt.MockTestId,
                TestTitle = attempt.MockTest.Title,
                Score = attempt.Score,
                TotalMarks = attempt.MockTest.TotalMarks,
                StartedAt = attempt.StartedAt,
                SubmittedAt = attempt.SubmittedAt,
                CheatingAttempts = attempt.CheatingAttempts,
                IsAutoSubmitted = attempt.IsAutoSubmitted
            };
        }

        public async Task<List<TestAttemptResponseVM>> GetMyAttempts(string appUserId)
        {
            return await _context.TestAttempts
                .Include(a => a.MockTest)
                .Where(a => a.AppUserId == appUserId && a.IsActive)
                .OrderByDescending(a => a.StartedAt)
                .Select(a => new TestAttemptResponseVM
                {
                    Id = a.Id,
                    MockTestId = a.MockTestId,
                    TestTitle = a.MockTest.Title,
                    Score = a.Score,
                    TotalMarks = a.MockTest.TotalMarks,
                    StartedAt = a.StartedAt,
                    SubmittedAt = a.SubmittedAt,
                    CheatingAttempts = a.CheatingAttempts,
                    IsAutoSubmitted = a.IsAutoSubmitted
                }).ToListAsync();
        }

        public async Task<List<TestAttemptResponseVM>> GetAllAttempts()
        {
            var attempts = await _context.TestAttempts
                .Include(a => a.MockTest)
                .Include(a => a.AppUser)
                .Where(a => a.IsActive)
                .OrderByDescending(a => a.StartedAt)
                .ToListAsync();

            var userIds = attempts.Select(a => a.AppUserId).Where(id => id != null).Distinct().ToList();
            var appUsers = await _context.AppUsers.Where(u => userIds.Contains(u.AspNetUserId)).ToDictionaryAsync(u => u.AspNetUserId, u => u);

            return attempts.Select(a => new TestAttemptResponseVM
            {
                Id = a.Id,
                MockTestId = a.MockTestId,
                TestTitle = a.MockTest?.Title ?? "Unknown Test",
                Score = a.Score,
                TotalMarks = a.MockTest?.TotalMarks ?? 0,
                PassingMarks = a.MockTest?.PassingMarks ?? 0,
                StartedAt = a.StartedAt,
                SubmittedAt = a.SubmittedAt,
                CheatingAttempts = a.CheatingAttempts,
                IsAutoSubmitted = a.IsAutoSubmitted,
                StudentName = (a.AppUserId != null && appUsers.ContainsKey(a.AppUserId)) 
                                ? appUsers[a.AppUserId].FirstName + " " + appUsers[a.AppUserId].LastName 
                                : (a.AppUser?.UserName ?? "Unknown"),
                StudentEmail = a.AppUser?.Email ?? "Unknown",
                IsPassed = a.SubmittedAt.HasValue && a.Score >= (a.MockTest?.PassingMarks ?? 0)
            }).ToList();
        }
    }
}
