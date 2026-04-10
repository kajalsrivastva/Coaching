using Coaching.Repositories.Abstract;
using Coaching.Services.Abstract;
using Coaching.ViewModel;

namespace Coaching.Services.Concrete
{
    public class CourseService : ICourseService
    {
        private readonly ICourseRepository _courseRepository;
        public CourseService(ICourseRepository courseRepository) => _courseRepository = courseRepository;

        public async Task<List<CourseResponseVM>> GetAllCourses()
            => await _courseRepository.GetAllCourses();

        public async Task<CourseResponseVM> GetCourseById(int id)
            => await _courseRepository.GetCourseById(id);

        public async Task<CourseResponseVM> CreateCourse(CourseRequestVM request, string userId)
            => await _courseRepository.CreateCourse(request, userId);

        public async Task<bool> UpdateCourse(int id, CourseRequestVM request, string userId)
            => await _courseRepository.UpdateCourse(id, request, userId);

        public async Task<bool> DeleteCourse(int id)
            => await _courseRepository.DeleteCourse(id);
    }
}
