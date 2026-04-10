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
    public class SiteSettingsController : ControllerBase
    {
        private readonly ISiteSettingsService _siteSettingsService;
        private readonly UserManager<ApplicationUser> _userManager;

        public SiteSettingsController(ISiteSettingsService siteSettingsService, UserManager<ApplicationUser> userManager)
        {
            _siteSettingsService = siteSettingsService;
            _userManager = userManager;
        }

        // Public - frontend reads settings
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            try
            {
                var res = new SiteSettingsListResponse
                {
                    ResponseData = await _siteSettingsService.GetAllSettings(),
                    ResponseCode = ResponseCodes.Success,
                    ResponseMessage = SystemMessages.RecordsReturnedSuccessfully
                };
                return Ok(res);
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.SiteSettings, SerilogKeywordAction.GetAll, null, ex);
                return StatusCode(500);
            }
        }

        [HttpGet("group/{group}")]
        public async Task<IActionResult> GetByGroup(string group)
        {
            try
            {
                var res = new SiteSettingsGroupResponse
                {
                    ResponseData = await _siteSettingsService.GetSettingsByGroup(group),
                    ResponseCode = ResponseCodes.Success,
                    ResponseMessage = SystemMessages.RecordsReturnedSuccessfully
                };
                return Ok(res);
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.SiteSettings, SerilogKeywordAction.GetAll, null, ex);
                return StatusCode(500);
            }
        }

        [HttpPut, Authorize(Roles = "Admin")]
        public async Task<IActionResult> Update([FromBody] SiteSettingUpdateVM request)
        {
            try
            {
                var userId = _userManager.GetUserId(User);
                var updated = await _siteSettingsService.UpdateSetting(request, userId);
                return Ok(new BaseResponse
                {
                    ResponseCode = updated ? ResponseCodes.Success : ResponseCodes.NotFound,
                    ResponseMessage = updated ? SystemMessages.SettingsUpdatedSuccessfully : SystemMessages.SettingsNotFound
                });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.SiteSettings, SerilogKeywordAction.Update, null, ex);
                return StatusCode(500);
            }
        }

        [HttpPut("bulk"), Authorize(Roles = "Admin")]
        public async Task<IActionResult> BulkUpdate([FromBody] SiteSettingsBulkUpdateVM request)
        {
            try
            {
                var userId = _userManager.GetUserId(User);
                var updated = await _siteSettingsService.BulkUpdateSettings(request, userId);
                return Ok(new BaseResponse
                {
                    ResponseCode = updated ? ResponseCodes.Success : ResponseCodes.Error,
                    ResponseMessage = updated ? SystemMessages.SettingsUpdatedSuccessfully : "Update failed."
                });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.SiteSettings, SerilogKeywordAction.Update, null, ex);
                return StatusCode(500);
            }
        }
    }
}
