using Coaching.Repositories.Abstract;
using Coaching.Services.Abstract;
using Coaching.ViewModel;

namespace Coaching.Services.Concrete
{
    public class StudyMaterialService : IStudyMaterialService
    {
        private readonly IStudyMaterialRepository _repo;
        public StudyMaterialService(IStudyMaterialRepository repo) => _repo = repo;

        public async Task<List<StudyMaterialResponseVM>> GetAll() => await _repo.GetAll();
        public async Task<List<StudyMaterialResponseVM>> GetByCourseId(int courseId) => await _repo.GetByCourseId(courseId);
        public async Task<StudyMaterialResponseVM> Create(StudyMaterialRequestVM request, string userId) => await _repo.Create(request, userId);
        public async Task<StudyMaterialResponseVM> Update(int id, StudyMaterialRequestVM request, string userId) => await _repo.Update(id, request, userId);
        public async Task<bool> Delete(int id) => await _repo.Delete(id);
    }
}
