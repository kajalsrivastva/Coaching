using Coaching.Core.Helper;
using Coaching.Core.Serilog;
using Coaching.DataModel.Model.Common;
using Coaching.Services.Abstract;
using Coaching.ViewModel;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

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
                var (success, message) = await _enrollmentService.CreateEnrollment(request);
                res.ResponseCode = success ? ResponseCodes.Success : ResponseCodes.Duplicate;
                res.ResponseMessage = message;
                return Ok(res);
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Enrollment, SerilogKeywordAction.Submit, null, ex);
                return StatusCode(500);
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
    }
}
