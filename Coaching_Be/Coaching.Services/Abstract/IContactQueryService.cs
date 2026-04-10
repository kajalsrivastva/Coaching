using Coaching.ViewModel;

namespace Coaching.Services.Abstract
{
    public interface IContactQueryService
    {
        Task<List<ContactQueryResponseVM>> GetAllContactQueries();
        Task<bool> SubmitContactQuery(ContactQueryRequestVM request);
        Task<bool> UpdateContactQueryStatus(ContactQueryStatusUpdateVM request, string adminUserId);
    }
}
