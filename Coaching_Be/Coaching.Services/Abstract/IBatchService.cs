using Coaching.ViewModel;

namespace Coaching.Services.Abstract
{
    public interface IBatchService
    {
        Task<List<BatchResponseVM>> GetAllBatches();
        Task<List<BatchResponseVM>> GetBatchesByCourseId(int courseId);
        Task<BatchResponseVM> GetBatchById(int id);
        Task<BatchResponseVM> CreateBatch(BatchRequestVM request, string userId);
        Task<bool> UpdateBatch(int id, BatchRequestVM request, string userId);
        Task<bool> DeleteBatch(int id, string userId);
    }
}
