using Coaching.ViewModel;

namespace Coaching.Repositories.Abstract
{
    public interface IContactQueryRepository
    {
        Task<List<ContactQueryResponseVM>> GetAllContactQueries();
        Task<bool> CreateContactQuery(ContactQueryRequestVM request);
        Task<bool> UpdateContactQueryStatus(int id, string status, string adminNotes, string adminUserId);
        Task<bool> DeleteContactQuery(int id, string adminUserId);
    }
}
