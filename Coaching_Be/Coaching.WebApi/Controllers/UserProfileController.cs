using Azure;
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
    public class UserProfileController : ControllerBase
    {
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly IUserProfileService _userProfileService;
        public UserProfileController(UserManager<ApplicationUser> userManager, IUserProfileService userProfileService)
        {
            _userManager = userManager;
            _userProfileService = userProfileService;
        }

        [HttpGet("profile")]
        [Authorize]
        public async Task<IActionResult> GetProfile()
        {
            var aspNetUserId = _userManager.GetUserId(User);
            try
            {
                var response = new ProfileResponse();
                
                if (string.IsNullOrEmpty(aspNetUserId))
                {
                    response.ResponseCode = ResponseCodes.Unauthorized;
                    response.ResponseMessage = SystemMessages.UserNotFound;
                }

                var profile = await _userProfileService.GetProfileAsync(aspNetUserId);

                if (profile == null)
                {
                    response.ResponseData = profile;
                    response.ResponseCode = ResponseCodes.NotFound;
                    response.ResponseMessage = SystemMessages.ProfileNotFound;
                }
                else
                {
                    response.ResponseData = profile;
                    response.ResponseCode = ResponseCodes.Success;
                    response.ResponseMessage = SystemMessages.RecordsReturnedSuccessfully;
                }

                return Ok(response);
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.UserProfile, SerilogKeywordAction.GetProfile, aspNetUserId, ex);
                return StatusCode((int)ResponseCodes.Error);
            }
          
        }


        [HttpPut("update-profile")]
        [Authorize]
        public async Task<IActionResult> UpdateProfile([FromBody] UpdateProfileVM vm)
        {
            var aspNetUserId = _userManager.GetUserId(User);
            try
            {
                var response = new BaseResponse();
                if (!ModelState.IsValid)
                    return BadRequest(ModelState);

                if (string.IsNullOrEmpty(aspNetUserId))
                {
                    response.ResponseCode = ResponseCodes.Unauthorized;
                    response.ResponseMessage = SystemMessages.UserNotFound;
                }

                var result = await _userProfileService.UpdateProfileAsync(aspNetUserId, vm);

                if (!result)
                {
   
                    response.ResponseCode = ResponseCodes.NotFound;
                    response.ResponseMessage = SystemMessages.ProfileNotFound;
                }
                else
                {
                    response.ResponseCode = ResponseCodes.Success;
                    response.ResponseMessage = SystemMessages.UserProfileUpdateSuccessfully;
                }
                    

                return Ok(response);
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.UserProfile, SerilogKeywordAction.UpdateProfile, aspNetUserId, ex);
                return StatusCode((int)ResponseCodes.Error);
            }
            
        }

        [HttpPost("change-password")]
        [Authorize]
        public async Task<IActionResult> ChangePassword([FromBody] ChangePasswordVM vm)
        {
            var aspNetUserId = _userManager.GetUserId(User);
            try
            {
                var response = new BaseResponse();
                if (!ModelState.IsValid)
                    return BadRequest(ModelState);

                if (string.IsNullOrEmpty(aspNetUserId))
                {
                    response.ResponseCode = ResponseCodes.Unauthorized;
                    response.ResponseMessage = SystemMessages.UserNotFound;
                    return Ok(response);
                }

                var user = await _userManager.FindByIdAsync(aspNetUserId);
                if (user == null)
                {
                    response.ResponseCode = ResponseCodes.NotFound;
                    response.ResponseMessage = SystemMessages.UserNotFound;
                    return Ok(response);
                }

                var result = await _userManager.ChangePasswordAsync(user, vm.CurrentPassword, vm.NewPassword);

                if (!result.Succeeded)
                {
                    response.ResponseCode = ResponseCodes.Error;
                    response.ResponseMessage = string.Join(", ", result.Errors.Select(e => e.Description));
                }
                else
                {
                    response.ResponseCode = ResponseCodes.Success;
                    response.ResponseMessage = "Password changed successfully.";
                }

                return Ok(response);
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.UserProfile, SerilogKeywordAction.UpdateProfile, aspNetUserId, ex);
                return StatusCode((int)ResponseCodes.Error);
            }
        }
    }
}
