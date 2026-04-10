using Coaching.Core.Helper;
using Coaching.Repositories.Abstract;
using Coaching.Services.Abstract;
using Coaching.ViewModel;

namespace Coaching.Services.Concrete
{
    public class EnrollmentService : IEnrollmentService
    {
        private readonly IEnrollmentRepository _enrollmentRepository;
        public EnrollmentService(IEnrollmentRepository enrollmentRepository)
            => _enrollmentRepository = enrollmentRepository;

        public async Task<List<EnrollmentResponseVM>> GetAllEnrollments()
            => await _enrollmentRepository.GetAllEnrollments();

        public async Task<List<EnrollmentResponseVM>> GetEnrollmentsByBatchId(int batchId)
            => await _enrollmentRepository.GetEnrollmentsByBatchId(batchId);

        public async Task<EnrollmentResponseVM> GetEnrollmentById(int id)
            => await _enrollmentRepository.GetEnrollmentById(id);

        public async Task<(bool Success, string Message)> CreateEnrollment(EnrollmentRequestVM request)
        {
            if (await _enrollmentRepository.CheckAlreadyEnrolled(request.Email, request.BatchId))
                return (false, SystemMessages.EnrollmentAlreadyExists);

            if (!await _enrollmentRepository.HasAvailableSeats(request.BatchId))
                return (false, SystemMessages.BatchNotFound);

            await _enrollmentRepository.CreateEnrollment(request);
            return (true, SystemMessages.EnrollmentCreatedSuccessfully);
        }

        public async Task<bool> UpdateEnrollmentStatus(EnrollmentStatusUpdateVM request, string adminUserId)
            => await _enrollmentRepository.UpdateEnrollmentStatus(request.EnrollmentId, request.Status, request.AdminRemarks, adminUserId);
    }
}
