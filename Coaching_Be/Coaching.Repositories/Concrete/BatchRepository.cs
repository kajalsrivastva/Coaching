using Coaching.DataModel.Data;
using Coaching.DataModel.Model;
using Coaching.Repositories.Abstract;
using Coaching.ViewModel;
using Microsoft.EntityFrameworkCore;

namespace Coaching.Repositories.Concrete
{
    public class BatchRepository : IBatchRepository
    {
        private readonly ApplicationDbContext _context;
        public BatchRepository(ApplicationDbContext context) => _context = context;

        public async Task<List<BatchResponseVM>> GetAllBatches()
        {
            return await _context.Batches
                .Where(b => b.IsActive)
                .OrderByDescending(b => b.StartDate)
                .Select(b => new BatchResponseVM
                {
                    Id = b.Id,
                    BatchName = b.BatchName,
                    CourseId = b.CourseId,
                    CourseName = b.Course.Title,
                    CourseClassName = b.Course.ClassName,
                    StartDate = b.StartDate,
                    EndDate = b.EndDate,
                    TotalSeats = b.TotalSeats,
                    FilledSeats = b.FilledSeats,
                    Status = b.Status,
                    Schedule = b.Schedule,
                    LiveClassLink = b.LiveClassLink,
                    InstructorName = b.InstructorName,
                    EnrollmentDeadline = b.EnrollmentDeadline
                })
                .ToListAsync();
        }

        public async Task<List<BatchResponseVM>> GetBatchesByCourseId(int courseId)
        {
            return await _context.Batches
                .Where(b => b.CourseId == courseId && b.IsActive)
                .OrderByDescending(b => b.StartDate)
                .Select(b => new BatchResponseVM
                {
                    Id = b.Id,
                    BatchName = b.BatchName,
                    CourseId = b.CourseId,
                    CourseName = b.Course.Title,
                    CourseClassName = b.Course.ClassName,
                    StartDate = b.StartDate,
                    EndDate = b.EndDate,
                    TotalSeats = b.TotalSeats,
                    FilledSeats = b.FilledSeats,
                    Status = b.Status,
                    Schedule = b.Schedule,
                    LiveClassLink = b.LiveClassLink,
                    InstructorName = b.InstructorName,
                    EnrollmentDeadline = b.EnrollmentDeadline
                })
                .ToListAsync();
        }

        public async Task<BatchResponseVM> GetBatchById(int id)
        {
            return await _context.Batches
                .Where(b => b.Id == id && b.IsActive)
                .Select(b => new BatchResponseVM
                {
                    Id = b.Id,
                    BatchName = b.BatchName,
                    CourseId = b.CourseId,
                    CourseName = b.Course.Title,
                    CourseClassName = b.Course.ClassName,
                    StartDate = b.StartDate,
                    EndDate = b.EndDate,
                    TotalSeats = b.TotalSeats,
                    FilledSeats = b.FilledSeats,
                    Status = b.Status,
                    Schedule = b.Schedule,
                    LiveClassLink = b.LiveClassLink,
                    InstructorName = b.InstructorName,
                    EnrollmentDeadline = b.EnrollmentDeadline
                })
                .FirstOrDefaultAsync();
        }

        public async Task<BatchResponseVM> CreateBatch(BatchRequestVM request, string userId)
        {
            var batch = new Batch
            {
                BatchName = request.BatchName,
                CourseId = request.CourseId,
                StartDate = request.StartDate,
                EndDate = request.EndDate,
                TotalSeats = request.TotalSeats,
                Status = request.Status,
                Schedule = request.Schedule,
                LiveClassLink = request.LiveClassLink,
                InstructorName = request.InstructorName,
                EnrollmentDeadline = request.EnrollmentDeadline,
                CreatedUserId = userId,
                CreatedDate = DateTime.UtcNow,
                IsActive = true
            };
            _context.Batches.Add(batch);
            await _context.SaveChangesAsync();
            return await GetBatchById(batch.Id);
        }

        public async Task<bool> UpdateBatch(int id, BatchRequestVM request, string userId)
        {
            var batch = await _context.Batches.FirstOrDefaultAsync(b => b.Id == id && b.IsActive);
            if (batch == null) return false;

            batch.BatchName = request.BatchName;
            batch.StartDate = request.StartDate;
            batch.EndDate = request.EndDate;
            batch.TotalSeats = request.TotalSeats;
            batch.Status = request.Status;
            batch.Schedule = request.Schedule;
            batch.LiveClassLink = request.LiveClassLink;
            batch.InstructorName = request.InstructorName;
            batch.EnrollmentDeadline = request.EnrollmentDeadline;
            batch.ModifiedUserId = userId;
            batch.ModifiedDate = DateTime.UtcNow;

            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<bool> DeleteBatch(int id, string userId)
        {
            var batch = await _context.Batches.FirstOrDefaultAsync(b => b.Id == id && b.IsActive);
            if (batch == null) return false;

            batch.IsActive = false;
            batch.ModifiedUserId = userId;
            batch.ModifiedDate = DateTime.UtcNow;

            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<bool> IncrementFilledSeats(int batchId)
        {
            var batch = await _context.Batches.FirstOrDefaultAsync(b => b.Id == batchId && b.IsActive);
            if (batch == null) return false;
            batch.FilledSeats++;
            return await _context.SaveChangesAsync() > 0;
        }
    }
}
