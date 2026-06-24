using Coaching.Repositories.Abstract;
using Coaching.Services.Abstract;
using Coaching.ViewModel;

namespace Coaching.Services.Concrete
{
    public class FeePaymentService : IFeePaymentService
    {
        private readonly IFeePaymentRepository _repository;

        public FeePaymentService(IFeePaymentRepository repository)
        {
            _repository = repository;
        }

        public async Task<List<FeePaymentResponseVM>> GetPaymentsByEnrollmentId(int enrollmentId)
        {
            return await _repository.GetPaymentsByEnrollmentId(enrollmentId);
        }

        public async Task<(bool Success, string Message, FeePaymentResponseVM Data)> RecordOfflinePayment(FeePaymentRequestVM request, string adminUserId)
        {
            try
            {
                var payment = await _repository.RecordOfflinePayment(request, adminUserId);
                return (true, "Offline payment recorded successfully", payment);
            }
            catch (Exception ex)
            {
                return (false, ex.Message, null);
            }
        }

        public async Task<(bool Success, string Message, FeePaymentResponseVM Data)> InitiateOnlinePayment(FeePaymentRequestVM request)
        {
            try
            {
                var payment = await _repository.InitiateOnlinePayment(request);
                return (true, "Payment initiated successfully", payment);
            }
            catch (Exception ex)
            {
                return (false, ex.Message, null);
            }
        }

        public async Task<bool> UpdatePaymentStatus(int paymentId, string status, string transactionId)
        {
            return await _repository.UpdatePaymentStatus(paymentId, status, transactionId);
        }
    }
}
