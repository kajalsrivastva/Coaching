using Serilog.Parsing;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using static System.Net.WebRequestMethods;

namespace Coaching.Core.Helper
{
    public static class SystemMessages
    {
        public static string UserLoginSuccessfully = "User Login Successfully";
        public static string InvalidUser = "Invalid User";
        public static string RecordsNotFound = "RecordsNotFound";
        public static string InvalidEmailPassword = "Invalid email or password";
        public static string EmailRequired = "Email is required";
        public static string EmailNotFound = "Email not found";
        public static string EmailAlreadyExists = "Email already exists.";
        public static string UsersRegisterSuccessfully = "Users Register Successfully.";
        public static string UserCreationFailed = "User creation failed";
        public static string RoleAssignmentFailed = "Role assignment failed";
        public static string UserNotFound = "User not found";
        public static string ProfileNotFound = "Profile not found";
        public static string UserProfileUpdateSuccessfully = "User Profile update successfully";
        public static string UserFailedToUpdateProfile = "User Failed to update profile";
        public static string RecordsReturnedSuccessfully = "Records Returned Successfully.";
    }
}
