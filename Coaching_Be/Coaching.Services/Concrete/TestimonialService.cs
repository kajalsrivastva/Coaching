using Coaching.Repositories.Abstract;
using Coaching.Services.Abstract;
using Coaching.ViewModel;

namespace Coaching.Services.Concrete
{
    public class TestimonialService : ITestimonialService
    {
        private readonly ITestimonialRepository _testimonialRepository;
        public TestimonialService(ITestimonialRepository testimonialRepository)
            => _testimonialRepository = testimonialRepository;

        public async Task<List<TestimonialResponseVM>> GetAllTestimonials()
            => await _testimonialRepository.GetAllTestimonials();

        public async Task<List<TestimonialResponseVM>> GetFeaturedTestimonials()
            => await _testimonialRepository.GetFeaturedTestimonials();

        public async Task<TestimonialResponseVM> CreateTestimonial(TestimonialRequestVM request, string userId)
            => await _testimonialRepository.CreateTestimonial(request, userId);

        public async Task<bool> UpdateTestimonial(int id, TestimonialRequestVM request, string userId)
            => await _testimonialRepository.UpdateTestimonial(id, request, userId);

        public async Task<bool> DeleteTestimonial(int id)
            => await _testimonialRepository.DeleteTestimonial(id);
    }
}
