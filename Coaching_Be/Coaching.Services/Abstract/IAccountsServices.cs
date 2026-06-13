using Coaching.ViewModel;
using Microsoft.AspNetCore.Identity;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Coaching.Services.Abstract
{
    public interface IAccountsServices
    {
        Task<Tuple<SignInResult, bool>> PasswordSignIn(LoginRequestVM login);
        Task<UserInfo> GetUserInfoByUserName(string username);
        Task<bool> CheckEmailExists(string email);
        Task<bool> AddUsers(RegisterRequestVM Users);
        Task<BaseResponse> ForgotPasswordAsync(string email);
    }
}
