using Coaching.ViewModel;

namespace Coaching.Repositories.Abstract
{
    public interface ITestimonialRepository
    {
        Task<List<TestimonialResponseVM>> GetAllTestimonials();
        Task<List<TestimonialResponseVM>> GetFeaturedTestimonials();
        Task<TestimonialResponseVM> CreateTestimonial(TestimonialRequestVM request, string userId);
        Task<bool> UpdateTestimonial(int id, TestimonialRequestVM request, string userId);
        Task<bool> DeleteTestimonial(int id);
    }
}
