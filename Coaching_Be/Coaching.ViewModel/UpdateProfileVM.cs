using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Coaching.ViewModel
{
    public class UpdateProfileVM
    {
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public int? LawyerExperience { get; set; }
        public string LinkedinUrl { get; set; }
        public string PhoneNumber { get; set; }
        public string Email { get; set; }
    }
    public class ProfileResponse :BaseResponse
    {
        public UpdateProfileVM ResponseData { get; set; }
    }
}
