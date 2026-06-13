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
    public class StudyMaterialController : ControllerBase
    {
        private readonly IStudyMaterialService _service;
        private readonly UserManager<ApplicationUser> _userManager;

        public StudyMaterialController(IStudyMaterialService service, UserManager<ApplicationUser> userManager)
        {
            _service = service;
            _userManager = userManager;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            try
            {
                return Ok(new StudyMaterialListResponse
                {
                    ResponseData = await _service.GetAll(),
                    ResponseCode = ResponseCodes.Success,
                    ResponseMessage = SystemMessages.RecordsReturnedSuccessfully
                });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, "StudyMaterial", SerilogKeywordAction.GetAll, null, ex);
                return StatusCode(500);
            }
        }

        [HttpGet("by-course/{courseId}")]
        public async Task<IActionResult> GetByCourse(int courseId)
        {
            try
            {
                return Ok(new StudyMaterialListResponse
                {
                    ResponseData = await _service.GetByCourseId(courseId),
                    ResponseCode = ResponseCodes.Success,
                    ResponseMessage = SystemMessages.RecordsReturnedSuccessfully
                });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, "StudyMaterial", SerilogKeywordAction.GetAll, null, ex);
                return StatusCode(500);
            }
        }

        [HttpPost, Authorize(Roles = "Admin")]
        public async Task<IActionResult> Create([FromBody] StudyMaterialRequestVM request)
        {
            try
            {
                var userId = _userManager.GetUserId(User);
                var created = await _service.Create(request, userId);
                return Ok(new BaseResponse { ResponseCode = ResponseCodes.Success, ResponseMessage = "Study material added." });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, "StudyMaterial", SerilogKeywordAction.Create, null, ex);
                return StatusCode(500);
            }
        }

        [HttpPut("{id}"), Authorize(Roles = "Admin")]
        public async Task<IActionResult> Update(int id, [FromBody] StudyMaterialRequestVM request)
        {
            try
            {
                var userId = _userManager.GetUserId(User);
                var updated = await _service.Update(id, request, userId);
                if (updated == null)
                {
                    return Ok(new BaseResponse { ResponseCode = ResponseCodes.NotFound, ResponseMessage = "Not found." });
                }
                return Ok(new BaseResponse { ResponseCode = ResponseCodes.Success, ResponseMessage = "Study material updated." });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, "StudyMaterial", SerilogKeywordAction.Update, null, ex);
                return StatusCode(500);
            }
        }

        [HttpDelete("{id}"), Authorize(Roles = "Admin")]
        public async Task<IActionResult> Delete(int id)
        {
            try
            {
                var deleted = await _service.Delete(id);
                return Ok(new BaseResponse
                {
                    ResponseCode = deleted ? ResponseCodes.Success : ResponseCodes.NotFound,
                    ResponseMessage = deleted ? "Deleted." : "Not found."
                });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, "StudyMaterial", SerilogKeywordAction.Delete, null, ex);
                return StatusCode(500);
            }
        }
    }
}
