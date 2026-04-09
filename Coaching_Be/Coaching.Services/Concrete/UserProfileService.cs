using Coaching.Repositories.Abstract;
using Coaching.Services.Abstract;
using Coaching.ViewModel;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Coaching.Services.Concrete
{
    public class UserProfileService : IUserProfileService
    {
        private readonly IUserProfileRepository _userProfileRepository;
        public UserProfileService(IUserProfileRepository userProfileRepository)
        {
            _userProfileRepository = userProfileRepository; 
        }

        public async Task<UpdateProfileVM> GetProfileAsync(string userId)
        {
            return await _userProfileRepository.GetProfileAsync(userId);
        }

        async Task<bool> IUserProfileService.UpdateProfileAsync(string userId, UpdateProfileVM vm)
        {
           return await _userProfileRepository.UpdateProfileAsync(userId, vm);
        }
    }
}
