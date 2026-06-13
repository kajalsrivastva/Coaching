using Coaching.ViewModel;

namespace Coaching.Repositories.Abstract
{
    public interface IAttendanceRepository
    {
        Task<bool> MarkAttendance(AttendanceMarkRequestVM request, string adminUserId);
        Task<List<AttendanceResponseVM>> GetAttendanceByBatchAndDate(int batchId, DateTime date);
        Task<List<AttendanceResponseVM>> GetMyAttendance(string email);
    }
}
