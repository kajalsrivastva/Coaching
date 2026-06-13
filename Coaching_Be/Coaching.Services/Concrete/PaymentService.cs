using Coaching.Core.Helper;
using Coaching.Services.Abstract;
using Microsoft.Extensions.Options;
using Razorpay.Api;
using System.Collections.Generic;
using System.Security.Cryptography;
using System.Text;
using System.Threading.Tasks;

namespace Coaching.Services.Concrete
{
    public class PaymentService : IPaymentService
    {
        private readonly RazorpaySettings _razorpaySettings;

        public PaymentService(IOptions<RazorpaySettings> razorpaySettings)
        {
            _razorpaySettings = razorpaySettings.Value;
        }

        public async Task<string> CreateOrderAsync(decimal amount, string receiptId)
        {
            return await Task.Run(() =>
            {
                // Initialize Razorpay Client
                RazorpayClient client = new RazorpayClient(_razorpaySettings.KeyId, _razorpaySettings.KeySecret);

                // Create Order Request
                Dictionary<string, object> options = new Dictionary<string, object>
                {
                    { "amount", amount * 100 }, // Razorpay accepts amount in paise
                    { "currency", "INR" },
                    { "receipt", receiptId },
                    { "payment_capture", 1 },
                    { "notes", new Dictionary<string, string> {
                        { "enrollmentId", receiptId.Replace("rcptid_", "") }
                    } }
                };

                Order order = client.Order.Create(options);
                return order["id"].ToString();
            });
        }

        public bool VerifySignature(string orderId, string paymentId, string signature)
        {
            var payload = orderId + "|" + paymentId;
            var secret = _razorpaySettings.KeySecret;
            
            var actualSignature = GetHMACSHA256(payload, secret);
            return actualSignature == signature;
        }

        public bool VerifyWebhookSignature(string payload, string signature)
        {
            var secret = _razorpaySettings.WebhookSecret;
            if (string.IsNullOrEmpty(secret)) return false; // Fail if WebhookSecret is not set

            var actualSignature = GetHMACSHA256(payload, secret);
            return actualSignature == signature;
        }

        private string GetHMACSHA256(string text, string key)
        {
            UTF8Encoding encoder = new UTF8Encoding();
            byte[] hashValue;
            byte[] keyBytes = encoder.GetBytes(key);
            byte[] messageBytes = encoder.GetBytes(text);

            using (HMACSHA256 hash = new HMACSHA256(keyBytes))
            {
                hashValue = hash.ComputeHash(messageBytes);
            }

            return BitConverter.ToString(hashValue).Replace("-", "").ToLower();
        }
    }
}
