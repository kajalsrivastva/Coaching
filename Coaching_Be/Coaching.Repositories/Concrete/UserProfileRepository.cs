using Coaching.DataModel.Data;
using Coaching.DataModel.Model.Common;
using Coaching.Repositories.Abstract;
using Coaching.ViewModel;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Coaching.Repositories.Concrete
{
    public class UserProfileRepository : IUserProfileRepository
    {
        private readonly ApplicationDbContext _context;
        private readonly UserManager<ApplicationUser> _userManager;
        public UserProfileRepository(ApplicationDbContext context, UserManager<ApplicationUser> userManager)
        {
            _context = context;
            _userManager = userManager;
        }
        public async Task<UpdateProfileVM> GetProfileAsync(string userId)
        {
            var userData = await _userManager.FindByIdAsync(userId);
            if (userData == null)
            {
                return null;
            }

            var result = await _context.AppUsers
                .Where(x => x.AspNetUserId == userId)
                .Select(x => new UpdateProfileVM
                {
                    FirstName = x.FirstName,
                    LastName = x.LastName,
                    PhoneNumber = userData.PhoneNumber,
                    Email = userData.Email,
                })
                .FirstOrDefaultAsync();
            return result;
        }
        public async Task<bool> UpdateProfileAsync(string userId, UpdateProfileVM vm)
        {
            var strategy = _context.Database.CreateExecutionStrategy();
            return await strategy.ExecuteAsync(async () =>
            {
                using var transaction = await _context.Database.BeginTransactionAsync();

                try
                {
                    var user = await _userManager.FindByIdAsync(userId);
                    if (user == null)
                        return false;

                    user.PhoneNumber = vm.PhoneNumber;
                    await _userManager.UpdateAsync(user);

                    // 2. AppUsers update (common + lawyer fields)
                    var appUser = await _context.AppUsers
                        .FirstOrDefaultAsync(x => x.AspNetUserId == userId);

                    if (appUser == null)
                        return false;

                    appUser.FirstName = vm.FirstName;
                    appUser.LastName = vm.LastName;
                    appUser.ModifiedDate = DateTime.UtcNow;

                    await _context.SaveChangesAsync();

                    await transaction.CommitAsync();

                    return true;
                }
                catch
                {
                    await transaction.RollbackAsync();
                    throw;
                }
            });
        }


    }
}
