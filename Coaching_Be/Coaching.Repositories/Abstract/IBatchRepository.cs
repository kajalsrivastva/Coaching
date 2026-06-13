using Coaching.ViewModel;

namespace Coaching.Repositories.Abstract
{
    public interface IBatchRepository
    {
        Task<List<BatchResponseVM>> GetAllBatches();
        Task<List<BatchResponseVM>> GetBatchesByCourseId(int courseId);
        Task<BatchResponseVM> GetBatchById(int id);
        Task<BatchResponseVM> CreateBatch(BatchRequestVM request, string userId);
        Task<bool> UpdateBatch(int id, BatchRequestVM request, string userId);
        Task<bool> DeleteBatch(int id, string userId);
        Task<bool> IncrementFilledSeats(int batchId);
    }
}
