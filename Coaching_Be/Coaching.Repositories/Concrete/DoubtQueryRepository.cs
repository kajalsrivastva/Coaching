using Coaching.DataModel.Data;
using Coaching.DataModel.Model;
using Coaching.Repositories.Abstract;
using Coaching.ViewModel;
using Microsoft.EntityFrameworkCore;

namespace Coaching.Repositories.Concrete
{
    public class DoubtQueryRepository : IDoubtQueryRepository
    {
        private readonly ApplicationDbContext _context;
        public DoubtQueryRepository(ApplicationDbContext context) => _context = context;

        public async Task<List<DoubtQueryResponseVM>> GetAll()
        {
            return await _context.DoubtQueries
                .Where(d => d.IsActive)
                .OrderByDescending(d => d.CreatedDate)
                .Select(d => new DoubtQueryResponseVM
                {
                    Id = d.Id,
                    CourseId = d.CourseId,
                    CourseTitle = d.Course.Title,
                    StudentName = d.StudentName,
                    Phone = d.Phone,
                    Subject = d.Subject,
                    Topic = d.Topic,
                    Question = d.Question,
                    Status = d.Status,
                    Answer = d.Answer,
                    Mode = d.Mode,
                    CreatedDate = d.CreatedDate
                })
                .ToListAsync();
        }

        public async Task<List<DoubtQueryResponseVM>> GetPending()
        {
            return await _context.DoubtQueries
                .Where(d => d.IsActive && d.Status == "Pending")
                .OrderByDescending(d => d.CreatedDate)
                .Select(d => new DoubtQueryResponseVM
                {
                    Id = d.Id,
                    CourseId = d.CourseId,
                    CourseTitle = d.Course.Title,
                    StudentName = d.StudentName,
                    Phone = d.Phone,
                    Subject = d.Subject,
                    Topic = d.Topic,
                    Question = d.Question,
                    Status = d.Status,
                    Answer = d.Answer,
                    Mode = d.Mode,
                    CreatedDate = d.CreatedDate
                })
                .ToListAsync();
        }

        public async Task<bool> Submit(DoubtQueryRequestVM request)
        {
            var doubt = new DoubtQuery
            {
                CourseId = request.CourseId,
                StudentName = request.StudentName,
                Phone = request.Phone,
                Subject = request.Subject,
                Topic = request.Topic,
                Question = request.Question,
                Mode = request.Mode,
                Status = "Pending",
                CreatedDate = DateTime.UtcNow,
                IsActive = true
            };
            _context.DoubtQueries.Add(doubt);
            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<bool> Answer(int doubtId, string answer, string adminUserId)
        {
            var doubt = await _context.DoubtQueries.FirstOrDefaultAsync(d => d.Id == doubtId && d.IsActive);
            if (doubt == null) return false;
            doubt.Answer = answer;
            doubt.Status = "Answered";
            doubt.ModifiedUserId = adminUserId;
            doubt.ModifiedDate = DateTime.UtcNow;
            return await _context.SaveChangesAsync() > 0;
        }
    }
}
