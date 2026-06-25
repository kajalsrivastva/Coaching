using Coaching.Core.Helper;
using Coaching.Core.Serilog;
using Coaching.Repositories.Abstract;
using Coaching.Services.Abstract;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Threading.Tasks;

namespace Coaching.WebApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PaymentController : ControllerBase
    {
        private readonly IPaymentService _paymentService;
        private readonly IEnrollmentRepository _enrollmentRepository;
        private readonly IFeePaymentRepository _feePaymentRepository;

        public PaymentController(IPaymentService paymentService, IEnrollmentRepository enrollmentRepository, IFeePaymentRepository feePaymentRepository)
        {
            _paymentService = paymentService;
            _enrollmentRepository = enrollmentRepository;
            _feePaymentRepository = feePaymentRepository;
        }

        public class CreateOrderRequest
        {
            public decimal Amount { get; set; }
            public int EnrollmentId { get; set; }
        }

        [HttpPost("create-order")]
        public async Task<IActionResult> CreateOrder([FromBody] CreateOrderRequest request)
        {
            try
            {
                var receiptId = $"rcptid_{request.EnrollmentId}";
                var orderId = await _paymentService.CreateOrderAsync(request.Amount, receiptId);
                
                return Ok(new { responseCode = ResponseCodes.Success, responseMessage = "Order created", responseData = new { orderId } });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, "Payment", "CreateOrder", null, ex);
                return StatusCode(500, new { responseCode = 500, responseMessage = ex.Message });
            }
        }

        public class VerifyPaymentRequest
        {
            public int EnrollmentId { get; set; }
            public string RazorpayOrderId { get; set; }
            public string RazorpayPaymentId { get; set; }
            public string RazorpaySignature { get; set; }
        }

        [HttpPost("verify")]
        public async Task<IActionResult> VerifyPayment([FromBody] VerifyPaymentRequest request)
        {
            try
            {
                bool isVerified = _paymentService.VerifySignature(request.RazorpayOrderId, request.RazorpayPaymentId, request.RazorpaySignature);

                if (isVerified)
                {
                    // Update enrollment status
                    await _enrollmentRepository.UpdatePaymentStatus(request.EnrollmentId, "Completed", request.RazorpayPaymentId);
                    
                    // Fetch enrollment to get the FeeAmount
                    var enrollment = await _enrollmentRepository.GetEnrollmentById(request.EnrollmentId);
                    if (enrollment != null)
                    {
                        var feePaymentRequest = new Coaching.ViewModel.FeePaymentRequestVM
                        {
                            EnrollmentId = request.EnrollmentId,
                            Amount = enrollment.FeeAmount.GetValueOrDefault(0),
                            PaymentMode = "Online",
                            FeeMonth = "Full Course", // Or derived logic
                            Remarks = "Paid online via Razorpay",
                            TransactionId = request.RazorpayPaymentId
                        };
                        // Record payment using System as admin user
                        await _feePaymentRepository.RecordOfflinePayment(feePaymentRequest, "System");
                    }
                    
                    return Ok(new { responseCode = ResponseCodes.Success, responseMessage = "Payment verified successfully" });
                }

                return BadRequest(new { responseCode = ResponseCodes.Error, responseMessage = "Payment signature verification failed" });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, "Payment", "VerifyPayment", null, ex);
                return StatusCode(500, new { responseCode = 500, responseMessage = ex.Message });
            }
        }

        [HttpPost("webhook")]
        public async Task<IActionResult> Webhook()
        {
            try
            {
                var signature = Request.Headers["X-Razorpay-Signature"].ToString();
                
                using var reader = new System.IO.StreamReader(Request.Body);
                var payload = await reader.ReadToEndAsync();

                if (!_paymentService.VerifyWebhookSignature(payload, signature))
                {
                    return BadRequest("Invalid Signature");
                }

                // Parse the payload to extract enrollmentId and paymentId
                using var document = System.Text.Json.JsonDocument.Parse(payload);
                var root = document.RootElement;

                var eventType = root.GetProperty("event").GetString();
                if (eventType == "payment.captured")
                {
                    var paymentObj = root.GetProperty("payload").GetProperty("payment").GetProperty("entity");
                    var paymentId = paymentObj.GetProperty("id").GetString();
                    
                    if (paymentObj.TryGetProperty("notes", out var notesObj))
                    {
                        if (notesObj.TryGetProperty("enrollmentId", out var enrollmentIdProp))
                        {
                            if (int.TryParse(enrollmentIdProp.GetString(), out int enrollmentId))
                            {
                                await _enrollmentRepository.UpdatePaymentStatus(enrollmentId, "Completed", paymentId);
                            }
                        }
                    }
                }

                return Ok();
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, "Payment", "Webhook", null, ex);
                return StatusCode(500);
            }
        }
    }
}
