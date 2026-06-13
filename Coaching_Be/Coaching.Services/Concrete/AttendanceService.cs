using Coaching.Repositories.Abstract;
using Coaching.Services.Abstract;
using Coaching.ViewModel;

namespace Coaching.Services.Concrete
{
    public class AttendanceService : IAttendanceService
    {
        private readonly IAttendanceRepository _attendanceRepository;
        public AttendanceService(IAttendanceRepository attendanceRepository)
        {
            _attendanceRepository = attendanceRepository;
        }

        public async Task<bool> MarkAttendance(AttendanceMarkRequestVM request, string adminUserId)
            => await _attendanceRepository.MarkAttendance(request, adminUserId);

        public async Task<List<AttendanceResponseVM>> GetAttendanceByBatchAndDate(int batchId, DateTime date)
            => await _attendanceRepository.GetAttendanceByBatchAndDate(batchId, date);

        public async Task<List<AttendanceResponseVM>> GetMyAttendance(string email)
            => await _attendanceRepository.GetMyAttendance(email);
    }
}
