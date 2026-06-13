using Coaching.Core.Helper;
using Coaching.Core.Serilog;
using Coaching.DataModel.Model.Common;
using Coaching.Services.Abstract;
using Coaching.ViewModel;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace Coaching.WebApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class EnrollmentController : ControllerBase
    {
        private readonly IEnrollmentService _enrollmentService;
        private readonly UserManager<ApplicationUser> _userManager;

        public EnrollmentController(IEnrollmentService enrollmentService, UserManager<ApplicationUser> userManager)
        {
            _enrollmentService = enrollmentService;
            _userManager = userManager;
        }

        // Public - anyone can submit enrollment
        [HttpPost("~/api/enroll")]
        public async Task<IActionResult> Submit([FromBody] EnrollmentRequestVM request)
        {
            try
            {
                var res = new BaseResponse();
                if (!ModelState.IsValid)
                {
                    res.ResponseCode = ResponseCodes.InvalidModel;
                    res.ResponseMessage = SystemMessages.InvalidUser;
                    return Ok(res);
                }
                var (success, message, data) = await _enrollmentService.CreateEnrollment(request);
                return Ok(new
                {
                    ResponseCode = success ? ResponseCodes.Success : ResponseCodes.Duplicate,
                    ResponseMessage = message,
                    ResponseData = data
                });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Enrollment, SerilogKeywordAction.Submit, null, ex);
                return StatusCode(500, new { message = ex.Message, stack = ex.StackTrace, inner = ex.InnerException?.Message });
            }
        }

        [HttpGet, Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetAll()
        {
            try
            {
                var res = new EnrollmentListResponse
                {
                    ResponseData = await _enrollmentService.GetAllEnrollments(),
                    ResponseCode = ResponseCodes.Success,
                    ResponseMessage = SystemMessages.RecordsReturnedSuccessfully
                };
                return Ok(res);
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Enrollment, SerilogKeywordAction.GetAll, null, ex);
                return StatusCode(500);
            }
        }

        [HttpGet("my-enrollments"), Authorize]
        public async Task<IActionResult> GetMyEnrollments()
        {
            try
            {
                var user = await _userManager.GetUserAsync(User);
                if (user == null) return Unauthorized();

                var res = new EnrollmentListResponse
                {
                    ResponseData = await _enrollmentService.GetMyEnrollments(user.Email),
                    ResponseCode = ResponseCodes.Success,
                    ResponseMessage = SystemMessages.RecordsReturnedSuccessfully
                };
                return Ok(res);
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Enrollment, SerilogKeywordAction.GetAll, null, ex);
                return StatusCode(500);
            }
        }

        [HttpGet("by-batch/{batchId}"), Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetByBatch(int batchId)
        {
            try
            {
                var res = new EnrollmentListResponse
                {
                    ResponseData = await _enrollmentService.GetEnrollmentsByBatchId(batchId),
                    ResponseCode = ResponseCodes.Success,
                    ResponseMessage = SystemMessages.RecordsReturnedSuccessfully
                };
                return Ok(res);
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Enrollment, SerilogKeywordAction.GetAll, null, ex);
                return StatusCode(500);
            }
        }

        [HttpPut("update-status"), Authorize(Roles = "Admin")]
        public async Task<IActionResult> UpdateStatus([FromBody] EnrollmentStatusUpdateVM request)
        {
            try
            {
                var userId = _userManager.GetUserId(User);
                var updated = await _enrollmentService.UpdateEnrollmentStatus(request, userId);
                var res = new BaseResponse
                {
                    ResponseCode = updated ? ResponseCodes.Success : ResponseCodes.NotFound,
                    ResponseMessage = updated ? SystemMessages.EnrollmentStatusUpdated : SystemMessages.EnrollmentNotFound
                };
                return Ok(res);
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Enrollment, SerilogKeywordAction.UpdateStatus, null, ex);
                return StatusCode(500);
            }
        }
        [HttpPut("{id}"), Authorize(Roles = "Admin")]
        public async Task<IActionResult> UpdateEnrollment(int id, [FromBody] EditEnrollmentVM request)
        {
            try
            {
                if (!ModelState.IsValid)
                    return Ok(new BaseResponse { ResponseCode = ResponseCodes.InvalidModel, ResponseMessage = "Invalid details provided." });

                var userId = _userManager.GetUserId(User);
                var updated = await _enrollmentService.UpdateEnrollment(id, request, userId);
                var res = new BaseResponse
                {
                    ResponseCode = updated ? ResponseCodes.Success : ResponseCodes.NotFound,
                    ResponseMessage = updated ? "Enrollment updated successfully." : SystemMessages.EnrollmentNotFound
                };
                return Ok(res);
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Enrollment, SerilogKeywordAction.Update, null, ex);
                return StatusCode(500);
            }
        }
        public class MarkAsPaidRequest
        {
            public string TransactionId { get; set; }
        }

        [HttpPut("mark-as-paid/{id}")]
        public async Task<IActionResult> MarkAsPaid(int id, [FromBody] MarkAsPaidRequest request)
        {
            var adminUserId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var success = await _enrollmentService.UpdatePaymentStatus(id, "Completed", request.TransactionId);
            if (success)
            {
                return Ok(new BaseResponse { ResponseCode = ResponseCodes.Success, ResponseMessage = "Marked as paid successfully." });
            }
            return Ok(new BaseResponse { ResponseCode = ResponseCodes.Error, ResponseMessage = "Failed to mark as paid." });
        }
        [HttpDelete("{id}"), Authorize(Roles = "Admin")]
        public async Task<IActionResult> Delete(int id)
        {
            try
            {
                var userId = _userManager.GetUserId(User);
                var updated = await _enrollmentService.DeleteEnrollment(id, userId);
                var res = new BaseResponse
                {
                    ResponseCode = updated ? ResponseCodes.Success : ResponseCodes.NotFound,
                    ResponseMessage = updated ? "Enrollment deleted successfully." : SystemMessages.EnrollmentNotFound
                };
                return Ok(res);
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Enrollment, SerilogKeywordAction.Delete, null, ex);
                return StatusCode(500);
            }
        }
    }
}
