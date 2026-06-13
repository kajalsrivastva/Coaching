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
    public class AttendanceController : ControllerBase
    {
        private readonly IAttendanceService _attendanceService;
        private readonly UserManager<ApplicationUser> _userManager;

        public AttendanceController(IAttendanceService attendanceService, UserManager<ApplicationUser> userManager)
        {
            _attendanceService = attendanceService;
            _userManager = userManager;
        }

        [HttpPost("mark"), Authorize(Roles = "Admin")]
        public async Task<IActionResult> MarkAttendance([FromBody] AttendanceMarkRequestVM request)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(new BaseResponse { ResponseCode = ResponseCodes.InvalidModel, ResponseMessage = SystemMessages.InvalidUser });
                }

                var userId = _userManager.GetUserId(User);
                var success = await _attendanceService.MarkAttendance(request, userId);
                
                return Ok(new BaseResponse
                {
                    ResponseCode = success ? ResponseCodes.Success : ResponseCodes.NotFound,
                    ResponseMessage = success ? "Attendance marked successfully" : "Failed to mark attendance"
                });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Attendance, SerilogKeywordAction.Submit, null, ex);
                return StatusCode(500);
            }
        }

        [HttpGet("by-batch"), Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetByBatch([FromQuery] int batchId, [FromQuery] DateTime date)
        {
            try
            {
                var data = await _attendanceService.GetAttendanceByBatchAndDate(batchId, date);
                return Ok(new AttendanceListResponse
                {
                    ResponseCode = ResponseCodes.Success,
                    ResponseMessage = SystemMessages.RecordsReturnedSuccessfully,
                    ResponseData = data
                });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Attendance, SerilogKeywordAction.GetAll, null, ex);
                return StatusCode(500);
            }
        }

        [HttpGet("my-attendance"), Authorize]
        public async Task<IActionResult> GetMyAttendance()
        {
            try
            {
                var user = await _userManager.GetUserAsync(User);
                if (user == null) return Unauthorized();

                var data = await _attendanceService.GetMyAttendance(user.Email);
                return Ok(new AttendanceListResponse
                {
                    ResponseCode = ResponseCodes.Success,
                    ResponseMessage = SystemMessages.RecordsReturnedSuccessfully,
                    ResponseData = data
                });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Attendance, SerilogKeywordAction.GetAll, null, ex);
                return StatusCode(500);
            }
        }
    }
}
