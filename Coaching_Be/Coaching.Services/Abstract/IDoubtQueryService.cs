using Coaching.ViewModel;

namespace Coaching.Services.Abstract
{
    public interface IDoubtQueryService
    {
        Task<List<DoubtQueryResponseVM>> GetAll();
        Task<List<DoubtQueryResponseVM>> GetPending();
        Task<bool> Submit(DoubtQueryRequestVM request);
        Task<bool> Answer(DoubtAnswerVM request, string adminUserId);
    }
}
