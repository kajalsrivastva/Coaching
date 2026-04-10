using Coaching.ViewModel;

namespace Coaching.Services.Abstract
{
    public interface IEnrollmentService
    {
        Task<List<EnrollmentResponseVM>> GetAllEnrollments();
        Task<List<EnrollmentResponseVM>> GetEnrollmentsByBatchId(int batchId);
        Task<EnrollmentResponseVM> GetEnrollmentById(int id);
        Task<(bool Success, string Message)> CreateEnrollment(EnrollmentRequestVM request);
        Task<bool> UpdateEnrollmentStatus(EnrollmentStatusUpdateVM request, string adminUserId);
    }
}
