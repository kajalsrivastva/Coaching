using Coaching.ViewModel;

namespace Coaching.Services.Abstract
{
    public interface IStudyMaterialService
    {
        Task<List<StudyMaterialResponseVM>> GetAll();
        Task<List<StudyMaterialResponseVM>> GetByCourseId(int courseId);
        Task<StudyMaterialResponseVM> Create(StudyMaterialRequestVM request, string userId);
        Task<bool> Delete(int id);
    }
}
