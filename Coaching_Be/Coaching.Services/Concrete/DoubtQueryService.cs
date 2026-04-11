using Coaching.Repositories.Abstract;
using Coaching.Services.Abstract;
using Coaching.ViewModel;

namespace Coaching.Services.Concrete
{
    public class DoubtQueryService : IDoubtQueryService
    {
        private readonly IDoubtQueryRepository _repo;
        public DoubtQueryService(IDoubtQueryRepository repo) => _repo = repo;

        public async Task<List<DoubtQueryResponseVM>> GetAll() => await _repo.GetAll();
        public async Task<List<DoubtQueryResponseVM>> GetPending() => await _repo.GetPending();
        public async Task<bool> Submit(DoubtQueryRequestVM request) => await _repo.Submit(request);
        public async Task<bool> Answer(DoubtAnswerVM request, string adminUserId) => await _repo.Answer(request.DoubtId, request.Answer, adminUserId);
    }
}
