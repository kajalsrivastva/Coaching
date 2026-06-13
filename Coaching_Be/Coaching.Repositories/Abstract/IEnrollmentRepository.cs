using Coaching.ViewModel;

namespace Coaching.Repositories.Abstract
{
    public interface IEnrollmentRepository
    {
        Task<List<EnrollmentResponseVM>> GetAllEnrollments();
        Task<List<EnrollmentResponseVM>> GetEnrollmentsByBatchId(int batchId);
        Task<EnrollmentResponseVM> GetEnrollmentById(int id);
        Task<List<EnrollmentResponseVM>> GetMyEnrollments(string email);
        Task<bool> CheckAlreadyEnrolled(string email, int batchId);
        Task<bool> HasAvailableSeats(int batchId);
        Task<EnrollmentResponseVM> CreateEnrollment(EnrollmentRequestVM request);
        Task<bool> UpdateEnrollmentStatus(int id, string status, string adminRemarks, string adminUserId);
        Task<bool> UpdateEnrollment(int id, EditEnrollmentVM request, string adminUserId);
        Task<bool> DeleteEnrollment(int id, string adminUserId);
        Task<bool> UpdatePaymentStatus(int enrollmentId, string paymentStatus, string transactionId);
    }
}
