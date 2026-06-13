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
    public class BatchController : ControllerBase
    {
        private readonly IBatchService _batchService;
        private readonly UserManager<ApplicationUser> _userManager;

        public BatchController(IBatchService batchService, UserManager<ApplicationUser> userManager)
        {
            _batchService = batchService;
            _userManager = userManager;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            try
            {
                var res = new BatchListResponse
                {
                    ResponseData = await _batchService.GetAllBatches(),
                    ResponseCode = ResponseCodes.Success,
                    ResponseMessage = SystemMessages.RecordsReturnedSuccessfully
                };
                return Ok(res);
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Batch, SerilogKeywordAction.GetAll, null, ex);
                return StatusCode(500);
            }
        }

        [HttpGet("by-course/{courseId}")]
        public async Task<IActionResult> GetByCourse(int courseId)
        {
            try
            {
                var res = new BatchListResponse
                {
                    ResponseData = await _batchService.GetBatchesByCourseId(courseId),
                    ResponseCode = ResponseCodes.Success,
                    ResponseMessage = SystemMessages.RecordsReturnedSuccessfully
                };
                return Ok(res);
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Batch, SerilogKeywordAction.GetAll, null, ex);
                return StatusCode(500);
            }
        }

        [HttpPost, Authorize(Roles = "Admin")]
        public async Task<IActionResult> Create([FromBody] BatchRequestVM request)
        {
            try
            {
                var userId = _userManager.GetUserId(User);
                var res = new BatchSingleResponse
                {
                    ResponseData = await _batchService.CreateBatch(request, userId),
                    ResponseCode = ResponseCodes.Success,
                    ResponseMessage = SystemMessages.BatchCreatedSuccessfully
                };
                return Ok(res);
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Batch, SerilogKeywordAction.Create, null, ex);
                return StatusCode(500);
            }
        }

        [HttpPut("{id}"), Authorize(Roles = "Admin")]
        public async Task<IActionResult> Update(int id, [FromBody] BatchRequestVM request)
        {
            try
            {
                var userId = _userManager.GetUserId(User);
                var updated = await _batchService.UpdateBatch(id, request, userId);
                var res = new BaseResponse
                {
                    ResponseCode = updated ? ResponseCodes.Success : ResponseCodes.NotFound,
                    ResponseMessage = updated ? SystemMessages.BatchUpdatedSuccessfully : SystemMessages.BatchNotFound
                };
                return Ok(res);
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Batch, SerilogKeywordAction.Update, null, ex);
                return StatusCode(500);
            }
        }
        [HttpDelete("{id}"), Authorize(Roles = "Admin")]
        public async Task<IActionResult> Delete(int id)
        {
            try
            {
                var userId = _userManager.GetUserId(User);
                var updated = await _batchService.DeleteBatch(id, userId);
                var res = new BaseResponse
                {
                    ResponseCode = updated ? ResponseCodes.Success : ResponseCodes.NotFound,
                    ResponseMessage = updated ? "Batch deleted successfully." : SystemMessages.BatchNotFound
                };
                return Ok(res);
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Batch, SerilogKeywordAction.Delete, null, ex);
                return StatusCode(500);
            }
        }
    }
}
