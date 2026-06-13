using Coaching.Repositories.Abstract;
using Coaching.Services.Abstract;
using Coaching.ViewModel;

namespace Coaching.Services.Concrete
{
    public class BatchService : IBatchService
    {
        private readonly IBatchRepository _batchRepository;
        public BatchService(IBatchRepository batchRepository) => _batchRepository = batchRepository;

        public async Task<List<BatchResponseVM>> GetAllBatches()
            => await _batchRepository.GetAllBatches();

        public async Task<List<BatchResponseVM>> GetBatchesByCourseId(int courseId)
            => await _batchRepository.GetBatchesByCourseId(courseId);

        public async Task<BatchResponseVM> GetBatchById(int id)
            => await _batchRepository.GetBatchById(id);

        public async Task<BatchResponseVM> CreateBatch(BatchRequestVM request, string userId)
            => await _batchRepository.CreateBatch(request, userId);

        public async Task<bool> UpdateBatch(int id, BatchRequestVM request, string userId)
            => await _batchRepository.UpdateBatch(id, request, userId);

        public async Task<bool> DeleteBatch(int id, string userId)
            => await _batchRepository.DeleteBatch(id, userId);
    }
}
