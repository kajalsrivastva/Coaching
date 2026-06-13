using Azure.Core;
using Coaching.Core.Helper;
using Coaching.DataModel.Data;
using Coaching.DataModel.Model;
using Coaching.DataModel.Model.Common;
using Coaching.Repositories.Abstract;
using Coaching.ViewModel;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Coaching.Repositories.Concrete
{
    public class AccountsRepository : IAccountsRepository
    {
        private readonly ApplicationDbContext _context;
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly SignInManager<ApplicationUser> _signInManager;
        public AccountsRepository(ApplicationDbContext context, UserManager<ApplicationUser> userManager, SignInManager<ApplicationUser> signInManager)
        {
            _context = context;
            _userManager = userManager;
            _signInManager = signInManager;
        }
        //public async Task<bool> AddUsers(RegisterRequestVM model)
        //{
        //    var email = model.Email.Trim().ToLower();
        //    // 3. Create Identity User
        //    var user = new ApplicationUser
        //    {
        //        Email = email,
        //        UserName = email,
        //        PhoneNumber = model.PhoneNumber,
        //        IsActive = true
        //    };

        //    var result = await _userManager.CreateAsync(user, model.Password);

        //    await _userManager.AddToRoleAsync(user, model.Role);

        //    // 5. Save App User (your custom table)
        //    var appUser = new AppUsers
        //    {
        //        FirstName = model.FirstName,
        //        LastName = model.LastName,
        //        AspNetUserId = user.Id,
        //        CreatedUserId = user.Id,
        //        CreatedDate = DateTime.UtcNow,
        //        ModifiedDate = DateTime.UtcNow,
        //        IsActive = true
        //    };

        //    _context.AppUsers.Add(appUser);
        //    await _context.SaveChangesAsync();
        //    return true;
        //}
        public async Task<bool> AddUsers(RegisterRequestVM model)
        {
            var strategy = _context.Database.CreateExecutionStrategy();
            return await strategy.ExecuteAsync(async () =>
            {
                using var transaction = await _context.Database.BeginTransactionAsync();

                try
                {
                    var email = model.Email.Trim().ToLower();

                    if (model.Role == Roles.Admin.ToString())
                        return false;

                    // 1. Create Identity User
                    var user = new ApplicationUser
                    {
                        Email = email,
                        UserName = email,
                        PhoneNumber = model.PhoneNumber,
                        IsActive = true
                    };

                    var result = await _userManager.CreateAsync(user, model.Password);

                    if (!result.Succeeded)
                        return false;

                    // 2. Assign Role
                    var roleResult = await _userManager.AddToRoleAsync(user, model.Role);

                    if (!roleResult.Succeeded)
                        return false;

                    // 3. Save AppUser
                    var appUser = new AppUsers
                    {
                        FirstName = model.FirstName,
                        LastName = model.LastName,
                        AspNetUserId = user.Id,
                        CreatedUserId = user.Id,
                        CreatedDate = DateTime.UtcNow,
                        ModifiedDate = DateTime.UtcNow,
                        IsActive = true
                    };

                    _context.AppUsers.Add(appUser);
                    await _context.SaveChangesAsync();

                    // ✅ Commit
                    await transaction.CommitAsync();

                    return true;
                }
                catch (Exception)
                {
                    // ❌ Rollback
                    await transaction.RollbackAsync();
                    throw;
                }
            });
        }
        public async Task<bool> CheckEmailExists(string email)
        {
            if (string.IsNullOrWhiteSpace(email))
                return false;

            var user = await _userManager.FindByEmailAsync(email);
            if (user == null)
                return false;

            return await _context.AppUsers.AnyAsync(x => x.AspNetUserId == user.Id && x.IsActive);
        }
        public async Task<UserInfo> GetUserInfoByUserName(string email)
        {

            var userData = new UserInfo();
            var normalizedEmail = email.Trim().ToLower();
            var user = await _userManager.FindByEmailAsync(normalizedEmail);
            if (user == null)
                return null;
            var userDetails = await _context.AppUsers.FirstOrDefaultAsync(a => a.IsActive && a.AspNetUserId == user.Id);

            var roles = await _userManager.GetRolesAsync(user);

            if (roles.Contains(Roles.Admin.ToString())
                    || roles.Contains(Roles.Student.ToString())
                    || roles.Contains(Roles.Coach.ToString())
                    || roles.Contains(Roles.User.ToString())
                )
            {
                userData.UserName = user.UserName;
                userData.Email = user.Email;
                userData.Id = user.Id;
                userData.AppUserId = userDetails != null ? userDetails.Id : 0;
                userData.UserRoles = roles.ToArray();
                userData.IsActive = user.IsActive;
                userData.FirstName = userDetails != null ? userDetails.FirstName : null;
                userData.LastName = userDetails != null ? userDetails.LastName : null;
                userData.PhoneNumber = user.PhoneNumber;
            };
            return userData;
        }
        
       public async Task<SignInResult> PasswordSignIn(LoginRequestVM login)
        {
            var user = await _userManager.FindByEmailAsync(login.Email.Trim());
            if (user == null)
            {
                return SignInResult.Failed;
            }

            // Use SignInManager to check password
            var result = await _signInManager.CheckPasswordSignInAsync(user, login.Password, lockoutOnFailure: false);
            return result;
        }
    }
}
