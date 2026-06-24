using Coaching.Core.Helper;
using Coaching.Core.Serilog;
using Coaching.DataModel.Model.Common;
using Coaching.Services.Abstract;
using Coaching.Services.Concrete;
using Coaching.ViewModel;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace Coaching.WebApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AccountsController : ControllerBase
    {
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly IAccountsServices _accountsServices;
        private readonly JWTSettings _jwtSettings;
        private readonly IEmailService _emailService;
        public AccountsController(UserManager<ApplicationUser> userManager, IAccountsServices accountsServices, IOptions<JWTSettings> jwtSettings, IEmailService emailService)
        {
            _userManager = userManager;
            _accountsServices = accountsServices;
            _jwtSettings = jwtSettings?.Value;
            _emailService = emailService;
        }

        [HttpPost("~/api/register-users")]
        public async Task<IActionResult> RegisterUsers([FromBody] RegisterRequestVM request)
        {
            try
            {
                var res = new BaseResponse();
                // 1. Check user exists
                var existingUser = await _accountsServices.CheckEmailExists(request.Email);
                if (existingUser)
                {
                    res.ResponseCode = ResponseCodes.InvalidModel;
                    res.ResponseMessage = SystemMessages.EmailAlreadyExists;
                    return Ok(res);
                }
                var createUser = await _accountsServices.AddUsers(request);
                if (!createUser)
                {
                    res.ResponseCode = ResponseCodes.Error;
                    res.ResponseMessage = SystemMessages.UserCreationFailed;
                }
                else
                {
                    res.ResponseCode = ResponseCodes.Success;
                    res.ResponseMessage = SystemMessages.UsersRegisterSuccessfully;
                }
                
                return Ok(res);
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Accounts, SerilogKeywordAction.RegisterUsers, null, ex);
                return StatusCode((int)ResponseCodes.Error);
            }

        }

        [HttpPost("~/api/login")]
        public async Task<IActionResult> Login([FromBody] LoginRequestVM login)
        {
            try
            {
                if (ModelState.IsValid)
                {
                    IActionResult response = Unauthorized();
                    login.Email = login.Email.Trim();
                    var res = await AuthenticateUser(login);
                    return Ok(res);
                }
                else
                {
                    return Ok(ModelState);
                }
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Accounts, SerilogKeywordAction.Login, null, ex);
                return StatusCode((int)ResponseCodes.Error);
            }
        }

        private async Task<LoginResponse> AuthenticateUser(LoginRequestVM login)
        {
            try
            {
                LoginResponse response = new LoginResponse();

                // ✅ Step 1: Input validation
                if (login == null || string.IsNullOrEmpty(login.Email))
                {
                    response.ResponseCode = ResponseCodes.InvalidModel;
                    response.ResponseMessage = SystemMessages.EmailRequired;
                    return response;
                }

                // ✅ Step 2: Check user existence FIRST
                var userData = await _accountsServices.GetUserInfoByUserName(login.Email);

                if (userData == null)
                {
                    response.ResponseCode = ResponseCodes.InvalidModel;
                    response.ResponseMessage = SystemMessages.EmailNotFound;
                    return response;
                }

                // ✅ Step 3: Check active
                if (!userData.IsActive)
                {
                    response.ResponseCode = ResponseCodes.InvalidModel;
                    response.ResponseMessage = SystemMessages.InvalidUser;
                    return response;
                }

                // ✅ Step 4: Password check
                var result = await _accountsServices.PasswordSignIn(login);

                if (result.Item1.Succeeded && userData.IsActive)
               {
                    var appUser = await _userManager.FindByEmailAsync(login.Email);
                    if (appUser != null)
                    {
                        appUser.ActiveSessionId = Guid.NewGuid().ToString();
                        await _userManager.UpdateAsync(appUser);
                        userData.Token = GenerateJSONWebToken(login, userData.UserRoles.ToArray(), userData, appUser.ActiveSessionId);
                    }
                    else
                    {
                        userData.Token = GenerateJSONWebToken(login, userData.UserRoles.ToArray(), userData, null);
                    }

                    response.ResponseData = userData;
                    response.ResponseCode = ResponseCodes.Success;
                    response.ResponseMessage = SystemMessages.UserLoginSuccessfully;
                }
                else
                {
                    response.ResponseCode = ResponseCodes.InvalidModel;
                    response.ResponseMessage = SystemMessages.InvalidEmailPassword;
                }

                return response;
            }
            catch (Exception ex)
            {
                throw;
            }
        }
        private string GenerateJSONWebToken(LoginRequestVM login, string[] roles, UserInfo userData, string activeSessionId)
        {
            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_jwtSettings.Key));

            var claims = new List<Claim>
            {
               new Claim(JwtRegisteredClaimNames.Sub, userData.Id),
               new Claim(JwtRegisteredClaimNames.Email, login.Email ?? null),
               new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
            };
            
            if (!string.IsNullOrEmpty(activeSessionId))
            {
                claims.Add(new Claim("ActiveSessionId", activeSessionId));
            }
            // ✅ Add Roles
            if (roles != null)
            {
                foreach (var role in roles)
                {
                    claims.Add(new Claim(ClaimTypes.Role, role));
                }
            }

            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                issuer: _jwtSettings.Issuer,
                audience: _jwtSettings.Audience,
                claims: claims,
                expires: DateTime.UtcNow.AddMinutes(_jwtSettings.TokenExpiry_Minutes),
                signingCredentials: creds
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }

        [HttpPost("~/api/forgot-password")]
        public async Task<IActionResult> ForgotPassword([FromBody] ForgotPasswordVM request)
        {
            try
            {
                if (!ModelState.IsValid)
                    return BadRequest(ModelState);

                var res = await _accountsServices.ForgotPasswordAsync(request.Email);
                return Ok(res);
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Accounts, SerilogKeywordAction.ForgotPassword, null, ex);
                return StatusCode((int)ResponseCodes.Error);
            }
        }

        [HttpPost("~/api/reset-password")]
        public async Task<IActionResult> ResetPassword([FromBody] ResetPasswordVM request)
        {
            try
            {
                var res = new BaseResponse();
                if (!ModelState.IsValid)
                    return BadRequest(ModelState);

                var user = await _userManager.FindByEmailAsync(request.Email);
                if (user == null)
                {
                    res.ResponseCode = ResponseCodes.NotFound;
                    res.ResponseMessage = "User with this email does not exist.";
                    return Ok(res);
                }

                var result = await _userManager.ResetPasswordAsync(user, request.Token, request.NewPassword);
                
                if (result.Succeeded)
                {
                    res.ResponseCode = ResponseCodes.Success;
                    res.ResponseMessage = "Password has been reset successfully.";
                }
                else
                {
                    res.ResponseCode = ResponseCodes.Error;
                    res.ResponseMessage = string.Join(", ", result.Errors.Select(x => x.Description));
                }
                
                return Ok(res);
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Accounts, SerilogKeywordAction.ResetPassword, null, ex);
                return StatusCode((int)ResponseCodes.Error);
            }
        }
    }
}
