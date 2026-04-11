using System.Collections.Generic;
using System.Threading.Tasks;
using Coaching.ViewModel;

namespace Coaching.Services.Abstract
{
    public interface ITestimonialService
    {
        Task<List<TestimonialResponseVM>> GetAllTestimonials();
        Task<List<TestimonialResponseVM>> GetFeaturedTestimonials();
        Task<TestimonialResponseVM> CreateTestimonial(TestimonialRequestVM request, string userId);
        Task<bool> UpdateTestimonial(int id, TestimonialRequestVM request, string userId);
        Task<bool> DeleteTestimonial(int id);
    }
}
