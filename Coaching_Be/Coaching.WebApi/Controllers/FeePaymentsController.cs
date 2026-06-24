using Coaching.Core.Helper;
using Coaching.Core.Serilog;
using Coaching.Services.Abstract;
using Coaching.ViewModel;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace Coaching.WebApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class FeePaymentsController : ControllerBase
    {
        private readonly IFeePaymentService _feePaymentService;

        public FeePaymentsController(IFeePaymentService feePaymentService)
        {
            _feePaymentService = feePaymentService;
        }

        [HttpGet("enrollment/{enrollmentId}")]
        [Authorize]
        public async Task<IActionResult> GetPaymentsByEnrollmentId(int enrollmentId)
        {
            try
            {
                var payments = await _feePaymentService.GetPaymentsByEnrollmentId(enrollmentId);
                return Ok(new FeePaymentListResponse { ResponseCode = ResponseCodes.Success, ResponseMessage = SystemMessages.Success, ResponseData = payments });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.FeePayments, SerilogKeywordAction.GetAll, null, ex);
                return Ok(new BaseResponse { ResponseCode = ResponseCodes.Error, ResponseMessage = ex.Message });
            }
        }

        [HttpPost("record-offline")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> RecordOfflinePayment([FromBody] FeePaymentRequestVM request)
        {
            try
            {
                if (!ModelState.IsValid) return Ok(new BaseResponse { ResponseCode = ResponseCodes.InvalidModel, ResponseMessage = SystemMessages.InvalidUser });
                
                var adminUserId = User.FindFirstValue(ClaimTypes.NameIdentifier);
                var result = await _feePaymentService.RecordOfflinePayment(request, adminUserId);
                
                if (result.Success)
                    return Ok(new BaseResponse { ResponseCode = ResponseCodes.Success, ResponseMessage = result.Message });
                return Ok(new BaseResponse { ResponseCode = ResponseCodes.Error, ResponseMessage = result.Message });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.FeePayments, SerilogKeywordAction.Create, null, ex);
                return Ok(new BaseResponse { ResponseCode = ResponseCodes.Error, ResponseMessage = ex.Message });
            }
        }

        [HttpPost("initiate-online")]
        [Authorize]
        public async Task<IActionResult> InitiateOnlinePayment([FromBody] FeePaymentRequestVM request)
        {
            try
            {
                if (!ModelState.IsValid) return Ok(new BaseResponse { ResponseCode = ResponseCodes.InvalidModel, ResponseMessage = SystemMessages.InvalidUser });
                
                var result = await _feePaymentService.InitiateOnlinePayment(request);
                
                if (result.Success)
                    return Ok(new BaseResponse { ResponseCode = ResponseCodes.Success, ResponseMessage = result.Message });
                return Ok(new BaseResponse { ResponseCode = ResponseCodes.Error, ResponseMessage = result.Message });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.FeePayments, SerilogKeywordAction.Create, null, ex);
                return Ok(new BaseResponse { ResponseCode = ResponseCodes.Error, ResponseMessage = ex.Message });
            }
        }

        [HttpPost("update-status/{paymentId}")]
        [Authorize]
        public async Task<IActionResult> UpdatePaymentStatus(int paymentId, [FromBody] dynamic payload)
        {
            try
            {
                string status = payload.GetProperty("status").GetString();
                string transactionId = payload.GetProperty("transactionId").GetString();
                var result = await _feePaymentService.UpdatePaymentStatus(paymentId, status, transactionId);
                
                if (result)
                    return Ok(new BaseResponse { ResponseCode = ResponseCodes.Success, ResponseMessage = "Payment status updated" });
                return Ok(new BaseResponse { ResponseCode = ResponseCodes.Error, ResponseMessage = "Failed to update payment status" });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.FeePayments, SerilogKeywordAction.Update, null, ex);
                return Ok(new BaseResponse { ResponseCode = ResponseCodes.Error, ResponseMessage = ex.Message });
            }
        }
    }
}
