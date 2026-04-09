using Coaching.ViewModel;
using Microsoft.AspNetCore.Identity;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Coaching.Repositories.Abstract
{
    public interface IAccountsRepository
    {
        Task<SignInResult> PasswordSignIn(LoginRequestVM login);
        Task<UserInfo> GetUserInfoByUserName(string email);
        Task<bool> CheckEmailExists(string email);
        Task<bool> AddUsers(RegisterRequestVM users);
    }
}
