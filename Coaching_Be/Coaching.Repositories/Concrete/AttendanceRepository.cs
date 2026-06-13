using Coaching.DataModel.Data;
using Coaching.DataModel.Model;
using Coaching.Repositories.Abstract;
using Coaching.ViewModel;
using Microsoft.EntityFrameworkCore;

namespace Coaching.Repositories.Concrete
{
    public class AttendanceRepository : IAttendanceRepository
    {
        private readonly ApplicationDbContext _context;
        public AttendanceRepository(ApplicationDbContext context) => _context = context;

        public async Task<bool> MarkAttendance(AttendanceMarkRequestVM request, string adminUserId)
        {
            var date = request.Date.Date;
            
            foreach (var student in request.Students)
            {
                var existing = await _context.Attendances
                    .FirstOrDefaultAsync(a => a.BatchId == request.BatchId && a.EnrollmentId == student.EnrollmentId && a.Date.Date == date && a.IsActive);

                if (existing != null)
                {
                    existing.Status = student.Status;
                    existing.Remarks = student.Remarks;
                    existing.ModifiedDate = DateTime.UtcNow;
                    existing.ModifiedUserId = adminUserId;
                }
                else
                {
                    _context.Attendances.Add(new Attendance
                    {
                        BatchId = request.BatchId,
                        EnrollmentId = student.EnrollmentId,
                        Date = date,
                        Status = student.Status,
                        Remarks = student.Remarks,
                        CreatedDate = DateTime.UtcNow,
                        CreatedUserId = adminUserId,
                        IsActive = true
                    });
                }
            }

            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<List<AttendanceResponseVM>> GetAttendanceByBatchAndDate(int batchId, DateTime date)
        {
            var targetDate = date.Date;
            return await _context.Attendances
                .Where(a => a.BatchId == batchId && a.Date.Date == targetDate && a.IsActive)
                .Select(a => new AttendanceResponseVM
                {
                    Id = a.Id,
                    BatchId = a.BatchId,
                    BatchName = a.Batch.BatchName,
                    EnrollmentId = a.EnrollmentId,
                    StudentName = a.Enrollment.StudentName,
                    Date = a.Date,
                    Status = a.Status,
                    Remarks = a.Remarks
                })
                .ToListAsync();
        }

        public async Task<List<AttendanceResponseVM>> GetMyAttendance(string email)
        {
            return await _context.Attendances
                .Where(a => a.Enrollment.Email.ToLower() == email.ToLower() && a.IsActive)
                .OrderByDescending(a => a.Date)
                .Select(a => new AttendanceResponseVM
                {
                    Id = a.Id,
                    BatchId = a.BatchId,
                    BatchName = a.Batch.BatchName,
                    EnrollmentId = a.EnrollmentId,
                    StudentName = a.Enrollment.StudentName,
                    Date = a.Date,
                    Status = a.Status,
                    Remarks = a.Remarks
                })
                .ToListAsync();
        }
    }
}
