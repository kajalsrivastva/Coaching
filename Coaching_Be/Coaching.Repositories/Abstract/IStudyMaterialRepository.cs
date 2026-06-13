using Coaching.ViewModel;

namespace Coaching.Repositories.Abstract
{
    public interface IStudyMaterialRepository
    {
        Task<List<StudyMaterialResponseVM>> GetByCourseId(int courseId);
        Task<List<StudyMaterialResponseVM>> GetAll();
        Task<StudyMaterialResponseVM> Create(StudyMaterialRequestVM request, string userId);
        Task<StudyMaterialResponseVM> Update(int id, StudyMaterialRequestVM request, string userId);
        Task<bool> Delete(int id);
    }
}
