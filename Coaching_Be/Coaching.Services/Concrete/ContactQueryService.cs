using Coaching.Repositories.Abstract;
using Coaching.Services.Abstract;
using Coaching.ViewModel;

namespace Coaching.Services.Concrete
{
    public class ContactQueryService : IContactQueryService
    {
        private readonly IContactQueryRepository _contactQueryRepository;
        public ContactQueryService(IContactQueryRepository contactQueryRepository)
            => _contactQueryRepository = contactQueryRepository;

        public async Task<List<ContactQueryResponseVM>> GetAllContactQueries()
            => await _contactQueryRepository.GetAllContactQueries();

        public async Task<bool> SubmitContactQuery(ContactQueryRequestVM request)
            => await _contactQueryRepository.CreateContactQuery(request);

        public async Task<bool> UpdateContactQueryStatus(ContactQueryStatusUpdateVM request, string adminUserId)
            => await _contactQueryRepository.UpdateContactQueryStatus(request.Id, request.Status, request.AdminNotes, adminUserId);
    }
}
