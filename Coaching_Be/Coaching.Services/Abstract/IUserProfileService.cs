using Coaching.ViewModel;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Coaching.Services.Abstract
{
    public interface IUserProfileService
    {
        Task<UpdateProfileVM> GetProfileAsync(string userId);
        Task<bool> UpdateProfileAsync(string userId, UpdateProfileVM vm);
    }
}
