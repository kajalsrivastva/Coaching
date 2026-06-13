using Coaching.Repositories.Abstract;
using Coaching.Services.Abstract;
using Coaching.ViewModel;

namespace Coaching.Services.Concrete
{
    public class ContactQueryService : IContactQueryService
    {
        private readonly IContactQueryRepository _contactQueryRepository;
        private readonly IEmailService _emailService;

        public ContactQueryService(IContactQueryRepository contactQueryRepository, IEmailService emailService)
        {
            _contactQueryRepository = contactQueryRepository;
            _emailService = emailService;
        }

        public async Task<List<ContactQueryResponseVM>> GetAllContactQueries()
            => await _contactQueryRepository.GetAllContactQueries();

        public async Task<bool> SubmitContactQuery(ContactQueryRequestVM request)
        {
            var success = await _contactQueryRepository.CreateContactQuery(request);
            if (success)
            {
                var body = $@"
                    <h2>New Contact Query from {request.Name}!</h2>
                    <p><strong>Phone:</strong> {request.Phone}</p>
                    <p><strong>Message:</strong> {request.Message}</p>
                    <p>Please login to the admin panel to respond.</p>";
                // Sending notification to Admin (using a placeholder admin email or you can change it)
                await _emailService.SendEmailAsync("admin@pcccoaching.com", "New Contact Query Received - PCC", body);
            }
            return success;
        }

        public async Task<bool> UpdateContactQueryStatus(ContactQueryStatusUpdateVM request, string adminUserId)
        {
            var success = await _contactQueryRepository.UpdateContactQueryStatus(request.Id, request.Status, request.AdminNotes, adminUserId);
            // Since we don't have user's email, we cannot send them an email when status is updated to RESOLVED.
            return success;
        }

        public async Task<bool> DeleteContactQuery(int id, string adminUserId)
        {
            return await _contactQueryRepository.DeleteContactQuery(id, adminUserId);
        }
    }
}
