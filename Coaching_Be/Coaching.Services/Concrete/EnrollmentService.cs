using Coaching.Core.Helper;
using Coaching.Repositories.Abstract;
using Coaching.Services.Abstract;
using Coaching.ViewModel;
using System;
using System.Linq;

namespace Coaching.Services.Concrete
{
    public class EnrollmentService : IEnrollmentService
    {
        private readonly IEnrollmentRepository _enrollmentRepository;
        private readonly IEmailService _emailService;
        private readonly IAccountsServices _accountsServices;

        public EnrollmentService(IEnrollmentRepository enrollmentRepository, IEmailService emailService, IAccountsServices accountsServices)
        {
            _enrollmentRepository = enrollmentRepository;
            _emailService = emailService;
            _accountsServices = accountsServices;
        }

        public async Task<List<EnrollmentResponseVM>> GetAllEnrollments()
            => await _enrollmentRepository.GetAllEnrollments();

        public async Task<List<EnrollmentResponseVM>> GetEnrollmentsByBatchId(int batchId)
            => await _enrollmentRepository.GetEnrollmentsByBatchId(batchId);

        public async Task<EnrollmentResponseVM> GetEnrollmentById(int id)
            => await _enrollmentRepository.GetEnrollmentById(id);

        public async Task<List<EnrollmentResponseVM>> GetMyEnrollments(string email)
            => await _enrollmentRepository.GetMyEnrollments(email);

        public async Task<(bool Success, string Message, EnrollmentResponseVM Data)> CreateEnrollment(EnrollmentRequestVM request)
        {
            if (await _enrollmentRepository.CheckAlreadyEnrolled(request.Email, request.BatchId))
                return (false, SystemMessages.EnrollmentAlreadyExists, null);

            if (!await _enrollmentRepository.HasAvailableSeats(request.BatchId))
                return (false, SystemMessages.BatchNotFound, null);

            var createdEnrollment = await _enrollmentRepository.CreateEnrollment(request);

            string extraMessage = "";
            if (!await _accountsServices.CheckEmailExists(request.Email))
            {
                // Auto-register
                string password = GenerateRandomPassword();
                var names = request.StudentName.Split(' ', 2);
                string firstName = names[0];
                string lastName = names.Length > 1 ? names[1] : "";

                var registerVM = new RegisterRequestVM
                {
                    FirstName = firstName,
                    LastName = lastName,
                    Email = request.Email,
                    PhoneNumber = request.Phone,
                    Password = password,
                    ConfirmPassword = password,
                    Role = "Student" // Auto-assign Student role
                };

                await _accountsServices.AddUsers(registerVM);
                
                extraMessage = $@"
                <h3>Your Student Account Details</h3>
                <p>We have automatically created an account for you so you can access your course materials and mock tests.</p>
                <p><strong>Email:</strong> {request.Email}<br/>
                <strong>Password:</strong> {password}</p>
                <p>Please log in and change your password as soon as possible.</p>";
            }

            var body = $@"
                <h2>Welcome to PCC, {request.StudentName}!</h2>
                <p>We have successfully received your enrollment application.</p>
                {extraMessage}
                <p>Our team will review your application and notify you once it's approved.</p>
                <p>Best Regards,<br/>PCC Coaching Centre</p>";
            await _emailService.SendEmailAsync(request.Email, "Enrollment Application Received - PCC", body);

            if (!string.IsNullOrEmpty(extraMessage))
            {
                return (true, SystemMessages.EnrollmentCreatedSuccessfully + " " + extraMessage, createdEnrollment);
            }

            return (true, SystemMessages.EnrollmentCreatedSuccessfully, createdEnrollment);
        }

        private string GenerateRandomPassword()
        {
            const string upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
            const string lower = "abcdefghijklmnopqrstuvwxyz";
            const string digits = "0123456789";
            const string specials = "@#$!";
            
            var random = new Random();
            string pwd = new string(new[]
            {
                upper[random.Next(upper.Length)],
                lower[random.Next(lower.Length)],
                digits[random.Next(digits.Length)],
                specials[random.Next(specials.Length)]
            });

            string allChars = upper + lower + digits + specials;
            for (int i = 0; i < 4; i++)
                pwd += allChars[random.Next(allChars.Length)];

            return new string(pwd.OrderBy(x => random.Next()).ToArray());
        }

        public async Task<bool> UpdateEnrollmentStatus(EnrollmentStatusUpdateVM request, string adminUserId)
        {
            var success = await _enrollmentRepository.UpdateEnrollmentStatus(request.EnrollmentId, request.Status, request.AdminRemarks, adminUserId);
            if (success && (request.Status.Equals("APPROVED", StringComparison.OrdinalIgnoreCase) || request.Status.Equals("REJECTED", StringComparison.OrdinalIgnoreCase)))
            {
                var enrollment = await _enrollmentRepository.GetEnrollmentById(request.EnrollmentId);
                if (enrollment != null)
                {
                    var statusColor = request.Status.Equals("APPROVED", StringComparison.OrdinalIgnoreCase) ? "green" : "red";
                    var body = $@"
                        <h2>Update on your enrollment, {enrollment.StudentName}</h2>
                        <p>Your enrollment application for <strong>{enrollment.CourseName} - {enrollment.BatchName}</strong> has been <strong style='color:{statusColor};'>{request.Status}</strong>.</p>
                        <p><strong>Admin Remarks:</strong> {request.AdminRemarks}</p>
                        <p>If you have any questions, please contact us.</p>
                        <p>Best Regards,<br/>PCC Coaching Centre</p>";
                    await _emailService.SendEmailAsync(enrollment.Email, $"Your enrollment is {request.Status} - PCC", body);
                }
            }
            return success;
        }

        public async Task<bool> UpdateEnrollment(int id, EditEnrollmentVM request, string adminUserId)
        {
            return await _enrollmentRepository.UpdateEnrollment(id, request, adminUserId);
        }

        public async Task<bool> DeleteEnrollment(int id, string adminUserId)
        {
            return await _enrollmentRepository.DeleteEnrollment(id, adminUserId);
        }

        public async Task<bool> UpdatePaymentStatus(int enrollmentId, string paymentStatus, string transactionId)
        {
            return await _enrollmentRepository.UpdatePaymentStatus(enrollmentId, paymentStatus, transactionId);
        }
    }
}
