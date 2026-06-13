using Coaching.DataModel.Model.Common;
using Coaching.Repositories.Abstract;
using Coaching.Services.Abstract;
using Coaching.ViewModel;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Identity;
using System;
using System.IO;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Coaching.Core.Helper;

namespace Coaching.Services.Concrete
{
    public class AccountsServices : IAccountsServices
    {
        private readonly IAccountsRepository _accountsRepository;
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly IEmailService _emailService;
        private readonly IWebHostEnvironment _env;
        public AccountsServices(IAccountsRepository accountsRepository, UserManager<ApplicationUser> userManager, IEmailService emailService, IWebHostEnvironment env)
        {
            _accountsRepository = accountsRepository;
            _userManager = userManager;
            _emailService = emailService;
            _env = env;
        }
        public async Task<bool> CheckEmailExists(string email)
        {
            return await _accountsRepository.CheckEmailExists(email);
        }
        public async Task<bool> AddUsers(RegisterRequestVM user)
        {
            var result = await _accountsRepository.AddUsers(user);
            return result;
        }
        public async Task<UserInfo> GetUserInfoByUserName(string email)
        {
            var result = await _accountsRepository.GetUserInfoByUserName(email);
            return result;
        }

        public async Task<Tuple<SignInResult, bool>> PasswordSignIn(LoginRequestVM login)
        {
            var signInResult = await _accountsRepository.PasswordSignIn(login);
            var user = await _userManager.FindByEmailAsync(login.Email.Trim());

            if (user == null) return Tuple.Create(SignInResult.Failed, false);

            var isActive = user.IsActive &&
                           (!user.LockoutEnabled || (user.LockoutEnd == null || user.LockoutEnd <= DateTimeOffset.UtcNow));

            return Tuple.Create(signInResult, isActive);
        }

        public async Task<BaseResponse> ForgotPasswordAsync(string email)
        {
            var res = new BaseResponse();
            var user = await _userManager.FindByEmailAsync(email);
            if (user == null)
            {
                res.ResponseCode = ResponseCodes.NotFound;
                res.ResponseMessage = "User with this email does not exist.";
                return res;
            }

            var token = await _userManager.GeneratePasswordResetTokenAsync(user);
            var resetLink = $"http://localhost:3001/reset-password?email={Uri.EscapeDataString(email)}&token={Uri.EscapeDataString(token)}";
            
            var userInfo = await _accountsRepository.GetUserInfoByUserName(email);
            var firstName = userInfo?.FirstName ?? user.UserName.Split('@')[0];

            var templatePath = Path.Combine(_env.WebRootPath, "EmailTemplates", "ForgotPassword.html");
            string emailBody = "";
            if (File.Exists(templatePath))
            {
                emailBody = await File.ReadAllTextAsync(templatePath);
                emailBody = emailBody.Replace("{UserName}", firstName)
                                     .Replace("{ResetLink}", resetLink)
                                     .Replace("{Year}", DateTime.Now.Year.ToString());
            }
            else
            {
                emailBody = $@"
                    <h2>Reset Your Password</h2>
                    <p>You requested a password reset. Click the button below to set a new password:</p>
                    <a href='{resetLink}' style='display:inline-block;padding:10px 20px;background-color:#1e40af;color:white;text-decoration:none;border-radius:5px;'>Reset Password</a>
                    <br/><br/>
                    <p>If you did not request this, please ignore this email.</p>
                ";
            }

            await _emailService.SendEmailAsync(email, "Reset Your Password - PCC", emailBody);

            res.ResponseCode = ResponseCodes.Success;
            res.ResponseMessage = "Password reset link has been sent to your email.";
            return res;
        }
    }
}
