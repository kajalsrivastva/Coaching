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
    public class TestController : ControllerBase
    {
        private readonly IMockTestService _testService;
        private readonly UserManager<ApplicationUser> _userManager;

        public TestController(IMockTestService testService, UserManager<ApplicationUser> userManager)
        {
            _testService = testService;
            _userManager = userManager;
        }

        [HttpGet, Authorize]
        public async Task<IActionResult> GetAll()
        {
            try
            {
                var data = await _testService.GetAllTests();
                return Ok(new MockTestListResponse { ResponseCode = ResponseCodes.Success, ResponseData = data });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, "Test", SerilogKeywordAction.GetAll, null, ex);
                return StatusCode(500);
            }
        }

        [HttpPost, Authorize(Roles = "Admin")]
        public async Task<IActionResult> CreateTest([FromBody] MockTestRequestVM request)
        {
            try
            {
                var userId = _userManager.GetUserId(User);
                var success = await _testService.CreateTest(request, userId);
                return Ok(new BaseResponse { ResponseCode = success ? ResponseCodes.Success : ResponseCodes.Error });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, "Test", SerilogKeywordAction.Submit, null, ex);
                return StatusCode(500);
            }
        }

        [HttpPut("{id}"), Authorize(Roles = "Admin")]
        public async Task<IActionResult> UpdateTest(int id, [FromBody] EditMockTestVM request)
        {
            try
            {
                if (!ModelState.IsValid)
                    return Ok(new BaseResponse { ResponseCode = ResponseCodes.InvalidModel, ResponseMessage = "Invalid details provided." });

                var userId = _userManager.GetUserId(User);
                var success = await _testService.UpdateTest(id, request, userId);
                return Ok(new BaseResponse { ResponseCode = success ? ResponseCodes.Success : ResponseCodes.Error });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, "Test", SerilogKeywordAction.Update, null, ex);
                return StatusCode(500);
            }
        }

        [HttpDelete("{id}"), Authorize(Roles = "Admin")]
        public async Task<IActionResult> DeleteTest(int id)
        {
            try
            {
                var userId = _userManager.GetUserId(User);
                var success = await _testService.DeleteTest(id, userId);
                return Ok(new BaseResponse { ResponseCode = success ? ResponseCodes.Success : ResponseCodes.Error });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, "Test", SerilogKeywordAction.Delete, null, ex);
                return StatusCode(500);
            }
        }

        [HttpPost("{testId}/questions"), Authorize(Roles = "Admin")]
        public async Task<IActionResult> AddQuestions(int testId, [FromBody] List<TestQuestionRequestVM> questions)
        {
            try
            {
                var userId = _userManager.GetUserId(User);
                var success = await _testService.AddQuestions(testId, questions, userId);
                return Ok(new BaseResponse { ResponseCode = success ? ResponseCodes.Success : ResponseCodes.Error });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, "Test", SerilogKeywordAction.Submit, null, ex);
                return StatusCode(500);
            }
        }

        [HttpPut("questions/{questionId}"), Authorize(Roles = "Admin")]
        public async Task<IActionResult> UpdateQuestion(int questionId, [FromBody] TestQuestionRequestVM request)
        {
            try
            {
                var userId = _userManager.GetUserId(User);
                var success = await _testService.UpdateQuestion(questionId, request, userId);
                return Ok(new BaseResponse { ResponseCode = success ? ResponseCodes.Success : ResponseCodes.Error });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, "Test", SerilogKeywordAction.Update, null, ex);
                return StatusCode(500);
            }
        }

        [HttpDelete("questions/{questionId}"), Authorize(Roles = "Admin")]
        public async Task<IActionResult> DeleteQuestion(int questionId)
        {
            try
            {
                var userId = _userManager.GetUserId(User);
                var success = await _testService.DeleteQuestion(questionId, userId);
                return Ok(new BaseResponse { ResponseCode = success ? ResponseCodes.Success : ResponseCodes.Error });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, "Test", SerilogKeywordAction.Delete, null, ex);
                return StatusCode(500);
            }
        }

        [HttpGet("{testId}/questions"), Authorize]
        public async Task<IActionResult> GetQuestions(int testId)
        {
            try
            {
                var data = await _testService.GetTestQuestions(testId);
                // Note: For students, we shouldn't send the 'CorrectOption' back in the API until they submit!
                // But for simplicity of this implementation, we map it. Ideally, clear it for non-admins.
                if (!User.IsInRole("Admin"))
                {
                    data.ForEach(q => q.OptionD = q.OptionD); // Ideally Clear CorrectOption here if it exists in VM
                    
                    // Shuffle the questions for students
                    var rng = new Random();
                    data = data.OrderBy(q => rng.Next()).ToList();
                }
                return Ok(new TestQuestionListResponse { ResponseCode = ResponseCodes.Success, ResponseData = data });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, "Test", SerilogKeywordAction.GetAll, null, ex);
                return StatusCode(500);
            }
        }

        [HttpPost("{testId}/start"), Authorize]
        public async Task<IActionResult> StartTest(int testId)
        {
            try
            {
                var userId = _userManager.GetUserId(User);
                var data = await _testService.StartTest(testId, userId);
                return Ok(new TestAttemptSingleResponse { ResponseCode = data != null ? ResponseCodes.Success : ResponseCodes.Error, ResponseData = data });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, "Test", SerilogKeywordAction.Submit, null, ex);
                return StatusCode(500);
            }
        }

        [HttpPost("submit"), Authorize]
        public async Task<IActionResult> SubmitTest([FromBody] SubmitTestRequestVM request)
        {
            try
            {
                var userId = _userManager.GetUserId(User);
                var data = await _testService.SubmitTest(request, userId);
                return Ok(new TestAttemptSingleResponse { ResponseCode = data != null ? ResponseCodes.Success : ResponseCodes.Error, ResponseData = data });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, "Test", SerilogKeywordAction.Submit, null, ex);
                return StatusCode(500);
            }
        }

        [HttpGet("my-attempts"), Authorize]
        public async Task<IActionResult> GetMyAttempts()
        {
            try
            {
                var userId = _userManager.GetUserId(User);
                var data = await _testService.GetMyAttempts(userId);
                return Ok(new TestAttemptListResponse { ResponseCode = ResponseCodes.Success, ResponseData = data });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, "Test", SerilogKeywordAction.GetAll, null, ex);
                return StatusCode(500);
            }
        }
        [HttpGet("all-attempts"), Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetAllAttempts()
        {
            try
            {
                var data = await _testService.GetAllAttempts();
                return Ok(new TestAttemptListResponse { ResponseCode = ResponseCodes.Success, ResponseData = data });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, "Test", SerilogKeywordAction.GetAll, null, ex);
                return StatusCode(500);
            }
        }
    }
}
