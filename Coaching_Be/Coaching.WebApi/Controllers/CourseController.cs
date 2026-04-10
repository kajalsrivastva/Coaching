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
    public class CourseController : ControllerBase
    {
        private readonly ICourseService _courseService;
        private readonly UserManager<ApplicationUser> _userManager;

        public CourseController(ICourseService courseService, UserManager<ApplicationUser> userManager)
        {
            _courseService = courseService;
            _userManager = userManager;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            try
            {
                var res = new CourseListResponse
                {
                    ResponseData = await _courseService.GetAllCourses(),
                    ResponseCode = ResponseCodes.Success,
                    ResponseMessage = SystemMessages.RecordsReturnedSuccessfully
                };
                return Ok(res);
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Course, SerilogKeywordAction.GetAll, null, ex);
                return StatusCode(500);
            }
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            try
            {
                var data = await _courseService.GetCourseById(id);
                var res = new CourseSingleResponse
                {
                    ResponseData = data,
                    ResponseCode = data != null ? ResponseCodes.Success : ResponseCodes.NotFound,
                    ResponseMessage = data != null ? SystemMessages.RecordsReturnedSuccessfully : SystemMessages.CourseNotFound
                };
                return Ok(res);
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Course, SerilogKeywordAction.GetById, null, ex);
                return StatusCode(500);
            }
        }

        [HttpPost, Authorize(Roles = "Admin")]
        public async Task<IActionResult> Create([FromBody] CourseRequestVM request)
        {
            try
            {
                var userId = _userManager.GetUserId(User);
                var res = new CourseSingleResponse
                {
                    ResponseData = await _courseService.CreateCourse(request, userId),
                    ResponseCode = ResponseCodes.Success,
                    ResponseMessage = SystemMessages.CourseCreatedSuccessfully
                };
                return Ok(res);
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Course, SerilogKeywordAction.Create, null, ex);
                return StatusCode(500);
            }
        }

        [HttpPut("{id}"), Authorize(Roles = "Admin")]
        public async Task<IActionResult> Update(int id, [FromBody] CourseRequestVM request)
        {
            try
            {
                var userId = _userManager.GetUserId(User);
                var updated = await _courseService.UpdateCourse(id, request, userId);
                var res = new BaseResponse
                {
                    ResponseCode = updated ? ResponseCodes.Success : ResponseCodes.NotFound,
                    ResponseMessage = updated ? SystemMessages.CourseUpdatedSuccessfully : SystemMessages.CourseNotFound
                };
                return Ok(res);
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Course, SerilogKeywordAction.Update, null, ex);
                return StatusCode(500);
            }
        }

        [HttpDelete("{id}"), Authorize(Roles = "Admin")]
        public async Task<IActionResult> Delete(int id)
        {
            try
            {
                var deleted = await _courseService.DeleteCourse(id);
                var res = new BaseResponse
                {
                    ResponseCode = deleted ? ResponseCodes.Success : ResponseCodes.NotFound,
                    ResponseMessage = deleted ? SystemMessages.CourseDeletedSuccessfully : SystemMessages.CourseNotFound
                };
                return Ok(res);
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Course, SerilogKeywordAction.Delete, null, ex);
                return StatusCode(500);
            }
        }
    }
}
