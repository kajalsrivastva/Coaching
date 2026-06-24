using Coaching.ViewModel;

namespace Coaching.Services.Abstract
{
    public interface IFeePaymentService
    {
        Task<List<FeePaymentResponseVM>> GetPaymentsByEnrollmentId(int enrollmentId);
        Task<(bool Success, string Message, FeePaymentResponseVM Data)> RecordOfflinePayment(FeePaymentRequestVM request, string adminUserId);
        Task<(bool Success, string Message, FeePaymentResponseVM Data)> InitiateOnlinePayment(FeePaymentRequestVM request);
        Task<bool> UpdatePaymentStatus(int paymentId, string status, string transactionId);
    }
}
