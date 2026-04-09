using Coaching.ViewModel;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Coaching.Repositories.Abstract
{
    public interface IUserProfileRepository
    {
        Task<UpdateProfileVM> GetProfileAsync(string userId);
        Task<bool> UpdateProfileAsync(string userId, UpdateProfileVM vm);
    }
}
