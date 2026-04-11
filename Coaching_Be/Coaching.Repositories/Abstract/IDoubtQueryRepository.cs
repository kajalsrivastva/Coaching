using Coaching.ViewModel;

namespace Coaching.Repositories.Abstract
{
    public interface IDoubtQueryRepository
    {
        Task<List<DoubtQueryResponseVM>> GetAll();
        Task<List<DoubtQueryResponseVM>> GetPending();
        Task<bool> Submit(DoubtQueryRequestVM request);
        Task<bool> Answer(int doubtId, string answer, string adminUserId);
    }
}
