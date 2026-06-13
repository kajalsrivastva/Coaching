using Coaching.ViewModel;
using System.Threading.Tasks;

namespace Coaching.Services.Abstract
{
    public interface IPaymentService
    {
        Task<string> CreateOrderAsync(decimal amount, string receiptId);
        bool VerifySignature(string orderId, string paymentId, string signature);
        bool VerifyWebhookSignature(string payload, string signature);
    }
}
