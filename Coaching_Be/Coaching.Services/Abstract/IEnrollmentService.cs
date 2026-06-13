using Coaching.ViewModel;

namespace Coaching.Services.Abstract
{
    public interface IEnrollmentService
    {
        Task<List<EnrollmentResponseVM>> GetAllEnrollments();
        Task<List<EnrollmentResponseVM>> GetEnrollmentsByBatchId(int batchId);
        Task<EnrollmentResponseVM> GetEnrollmentById(int id);
        Task<List<EnrollmentResponseVM>> GetMyEnrollments(string email);
        Task<(bool Success, string Message, EnrollmentResponseVM Data)> CreateEnrollment(EnrollmentRequestVM request);
        Task<bool> UpdateEnrollmentStatus(EnrollmentStatusUpdateVM request, string adminUserId);
        Task<bool> UpdateEnrollment(int id, EditEnrollmentVM request, string adminUserId);
        Task<bool> DeleteEnrollment(int id, string adminUserId);
        Task<bool> UpdatePaymentStatus(int enrollmentId, string paymentStatus, string transactionId);
    }
}
