using Coaching.Core.Helper;
using Coaching.DataModel.Data;
using Coaching.DataModel.Model;
using Coaching.Repositories.Abstract;
using Coaching.ViewModel;
using Microsoft.EntityFrameworkCore;

namespace Coaching.Repositories.Concrete
{
    public class EnrollmentRepository : IEnrollmentRepository
    {
        private readonly ApplicationDbContext _context;
        public EnrollmentRepository(ApplicationDbContext context) => _context = context;

        public async Task<List<EnrollmentResponseVM>> GetAllEnrollments()
        {
            return await _context.Enrollments
                .Where(e => e.IsActive)
                .OrderByDescending(e => e.CreatedDate)
                .Select(e => new EnrollmentResponseVM
                {
                    Id = e.Id,
                    BatchId = e.BatchId,
                    BatchName = e.Batch.BatchName,
                    CourseName = e.Batch.Course.Title,
                    StudentName = e.StudentName,
                    ParentName = e.ParentName,
                    Phone = e.Phone,
                    Email = e.Email,
                    Address = e.Address,
                    PreviousClass = e.PreviousClass,
                    Status = e.Status,
                    AdminRemarks = e.AdminRemarks,
                    CreatedDate = e.CreatedDate
                })
                .ToListAsync();
        }

        public async Task<List<EnrollmentResponseVM>> GetEnrollmentsByBatchId(int batchId)
        {
            return await _context.Enrollments
                .Where(e => e.BatchId == batchId && e.IsActive)
                .OrderByDescending(e => e.CreatedDate)
                .Select(e => new EnrollmentResponseVM
                {
                    Id = e.Id,
                    BatchId = e.BatchId,
                    BatchName = e.Batch.BatchName,
                    CourseName = e.Batch.Course.Title,
                    StudentName = e.StudentName,
                    ParentName = e.ParentName,
                    Phone = e.Phone,
                    Email = e.Email,
                    Address = e.Address,
                    PreviousClass = e.PreviousClass,
                    Status = e.Status,
                    AdminRemarks = e.AdminRemarks,
                    CreatedDate = e.CreatedDate
                })
                .ToListAsync();
        }

        public async Task<EnrollmentResponseVM> GetEnrollmentById(int id)
        {
            return await _context.Enrollments
                .Where(e => e.Id == id && e.IsActive)
                .Select(e => new EnrollmentResponseVM
                {
                    Id = e.Id,
                    BatchId = e.BatchId,
                    BatchName = e.Batch.BatchName,
                    CourseName = e.Batch.Course.Title,
                    StudentName = e.StudentName,
                    ParentName = e.ParentName,
                    Phone = e.Phone,
                    Email = e.Email,
                    Address = e.Address,
                    PreviousClass = e.PreviousClass,
                    Status = e.Status,
                    AdminRemarks = e.AdminRemarks,
                    CreatedDate = e.CreatedDate
                })
                .FirstOrDefaultAsync();
        }

        public async Task<bool> CheckAlreadyEnrolled(string email, int batchId)
        {
            return await _context.Enrollments
                .AnyAsync(e => e.Email.ToLower() == email.ToLower() && e.BatchId == batchId && e.IsActive);
        }

        public async Task<bool> HasAvailableSeats(int batchId)
        {
            return await _context.Batches
                .AnyAsync(b => b.Id == batchId && b.IsActive && b.FilledSeats < b.TotalSeats);
        }

        public async Task<EnrollmentResponseVM> CreateEnrollment(EnrollmentRequestVM request)
        {
            using var transaction = await _context.Database.BeginTransactionAsync();
            try
            {
                var enrollment = new Enrollment
                {
                    BatchId = request.BatchId,
                    StudentName = request.StudentName,
                    ParentName = request.ParentName,
                    Phone = request.Phone,
                    Email = request.Email,
                    Address = request.Address,
                    PreviousClass = request.PreviousClass,
                    Status = "Pending",
                    CreatedDate = DateTime.UtcNow,
                    IsActive = true
                };
                _context.Enrollments.Add(enrollment);
                await _context.SaveChangesAsync();

                // Increment filled seats
                var batch = await _context.Batches.FirstOrDefaultAsync(b => b.Id == request.BatchId);
                if (batch != null)
                {
                    batch.FilledSeats++;
                    await _context.SaveChangesAsync();
                }

                await transaction.CommitAsync();
                return await GetEnrollmentById(enrollment.Id);
            }
            catch
            {
                await transaction.RollbackAsync();
                throw;
            }
        }

        public async Task<bool> UpdateEnrollmentStatus(int id, string status, string adminRemarks, string adminUserId)
        {
            var enrollment = await _context.Enrollments.FirstOrDefaultAsync(e => e.Id == id && e.IsActive);
            if (enrollment == null) return false;

            enrollment.Status = status;
            enrollment.AdminRemarks = adminRemarks;
            enrollment.ModifiedUserId = adminUserId;
            enrollment.ModifiedDate = DateTime.UtcNow;

            return await _context.SaveChangesAsync() > 0;
        }
    }
}
