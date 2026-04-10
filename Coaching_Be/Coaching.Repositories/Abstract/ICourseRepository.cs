using Coaching.ViewModel;

namespace Coaching.Repositories.Abstract
{
    public interface ICourseRepository
    {
        Task<List<CourseResponseVM>> GetAllCourses();
        Task<CourseResponseVM> GetCourseById(int id);
        Task<CourseResponseVM> CreateCourse(CourseRequestVM request, string userId);
        Task<bool> UpdateCourse(int id, CourseRequestVM request, string userId);
        Task<bool> DeleteCourse(int id);
    }
}
