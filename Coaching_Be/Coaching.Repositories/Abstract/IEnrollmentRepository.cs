using Coaching.ViewModel;

namespace Coaching.Repositories.Abstract
{
    public interface IEnrollmentRepository
    {
        Task<List<EnrollmentResponseVM>> GetAllEnrollments();
        Task<List<EnrollmentResponseVM>> GetEnrollmentsByBatchId(int batchId);
        Task<EnrollmentResponseVM> GetEnrollmentById(int id);
        Task<bool> CheckAlreadyEnrolled(string email, int batchId);
        Task<bool> HasAvailableSeats(int batchId);
        Task<EnrollmentResponseVM> CreateEnrollment(EnrollmentRequestVM request);
        Task<bool> UpdateEnrollmentStatus(int id, string status, string adminRemarks, string adminUserId);
    }
}
