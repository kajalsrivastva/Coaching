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

        // Course & Batch
        public static string CourseCreatedSuccessfully = "Course created successfully.";
        public static string CourseUpdatedSuccessfully = "Course updated successfully.";
        public static string CourseDeletedSuccessfully = "Course deleted successfully.";
        public static string CourseNotFound = "Course not found.";

        public static string BatchCreatedSuccessfully = "Batch created successfully.";
        public static string BatchUpdatedSuccessfully = "Batch updated successfully.";
        public static string BatchNotFound = "Batch not found.";

        // Enrollment
        public static string EnrollmentCreatedSuccessfully = "Enrollment submitted successfully.";
        public static string EnrollmentAlreadyExists = "You are already enrolled in this batch.";
        public static string EnrollmentNotFound = "Enrollment not found.";
        public static string EnrollmentStatusUpdated = "Enrollment status updated.";

        // Testimonial
        public static string TestimonialCreatedSuccessfully = "Testimonial created successfully.";
        public static string TestimonialUpdatedSuccessfully = "Testimonial updated successfully.";
        public static string TestimonialNotFound = "Testimonial not found.";

        // Contact
        public static string ContactQuerySubmitted = "Your query has been submitted. We will contact you soon.";
        public static string ContactQueryNotFound = "Contact query not found.";

        // Site Settings
        public static string SettingsUpdatedSuccessfully = "Settings updated successfully.";
        public static string SettingsNotFound = "Settings not found.";
        public static string Success = "Success";


    }
}
