using Coaching.ViewModel;

namespace Coaching.Services.Abstract
{
    public interface IAttendanceService
    {
        Task<bool> MarkAttendance(AttendanceMarkRequestVM request, string adminUserId);
        Task<List<AttendanceResponseVM>> GetAttendanceByBatchAndDate(int batchId, DateTime date);
        Task<List<AttendanceResponseVM>> GetMyAttendance(string email);
    }
}
