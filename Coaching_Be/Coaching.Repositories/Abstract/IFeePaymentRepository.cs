using Coaching.ViewModel;

namespace Coaching.Repositories.Abstract
{
    public interface IFeePaymentRepository
    {
        Task<List<FeePaymentResponseVM>> GetPaymentsByEnrollmentId(int enrollmentId);
        Task<FeePaymentResponseVM> RecordOfflinePayment(FeePaymentRequestVM request, string adminUserId);
        Task<FeePaymentResponseVM> InitiateOnlinePayment(FeePaymentRequestVM request);
        Task<bool> UpdatePaymentStatus(int paymentId, string status, string transactionId);
    }
}
