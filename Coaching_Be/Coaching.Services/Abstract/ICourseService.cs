using Coaching.ViewModel;

namespace Coaching.Services.Abstract
{
    public interface ICourseService
    {
        Task<List<CourseResponseVM>> GetAllCourses();
        Task<CourseResponseVM> GetCourseById(int id);
        Task<CourseResponseVM> CreateCourse(CourseRequestVM request, string userId);
        Task<bool> UpdateCourse(int id, CourseRequestVM request, string userId);
        Task<bool> DeleteCourse(int id);
    }
}
