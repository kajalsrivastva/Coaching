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
    public class ContactController : ControllerBase
    {
        private readonly IContactQueryService _contactQueryService;
        private readonly UserManager<ApplicationUser> _userManager;

        public ContactController(IContactQueryService contactQueryService, UserManager<ApplicationUser> userManager)
        {
            _contactQueryService = contactQueryService;
            _userManager = userManager;
        }

        // Public
        [HttpPost("~/api/contact")]
        public async Task<IActionResult> Submit([FromBody] ContactQueryRequestVM request)
        {
            try
            {
                var res = new BaseResponse();
                if (!ModelState.IsValid)
                {
                    res.ResponseCode = ResponseCodes.InvalidModel;
                    res.ResponseMessage = "Invalid request.";
                    return Ok(res);
                }
                await _contactQueryService.SubmitContactQuery(request);
                res.ResponseCode = ResponseCodes.Success;
                res.ResponseMessage = SystemMessages.ContactQuerySubmitted;
                return Ok(res);
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Contact, SerilogKeywordAction.Submit, null, ex);
                return StatusCode(500);
            }
        }

        [HttpGet, Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetAll()
        {
            try
            {
                var res = new ContactQueryListResponse
                {
                    ResponseData = await _contactQueryService.GetAllContactQueries(),
                    ResponseCode = ResponseCodes.Success,
                    ResponseMessage = SystemMessages.RecordsReturnedSuccessfully
                };
                return Ok(res);
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Contact, SerilogKeywordAction.GetAll, null, ex);
                return StatusCode(500);
            }
        }

        [HttpPut("update-status"), Authorize(Roles = "Admin")]
        public async Task<IActionResult> UpdateStatus([FromBody] ContactQueryStatusUpdateVM request)
        {
            try
            {
                var userId = _userManager.GetUserId(User);
                var updated = await _contactQueryService.UpdateContactQueryStatus(request, userId);
                return Ok(new BaseResponse
                {
                    ResponseCode = updated ? ResponseCodes.Success : ResponseCodes.NotFound,
                    ResponseMessage = updated ? "Status updated." : SystemMessages.ContactQueryNotFound
                });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Contact, SerilogKeywordAction.UpdateStatus, null, ex);
                return StatusCode(500);
            }
        }
        [HttpDelete("{id}"), Authorize(Roles = "Admin")]
        public async Task<IActionResult> Delete(int id)
        {
            try
            {
                var userId = _userManager.GetUserId(User);
                var updated = await _contactQueryService.DeleteContactQuery(id, userId);
                return Ok(new BaseResponse
                {
                    ResponseCode = updated ? ResponseCodes.Success : ResponseCodes.NotFound,
                    ResponseMessage = updated ? "Contact query deleted." : SystemMessages.ContactQueryNotFound
                });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Contact, SerilogKeywordAction.Delete, null, ex);
                return StatusCode(500);
            }
        }
    }
}

