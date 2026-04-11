using System;
using System.Collections.Generic;
using System.IO;
using System.Threading.Tasks;
using Coaching.Repositories.Abstract;
using Coaching.Services.Abstract;
using Coaching.ViewModel;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;

namespace Coaching.Services.Concrete
{
    public class TestimonialService : ITestimonialService
    {
        private readonly ITestimonialRepository _testimonialRepository;
        private readonly IWebHostEnvironment _environment;

        public TestimonialService(ITestimonialRepository testimonialRepository, IWebHostEnvironment environment)
        {
            _testimonialRepository = testimonialRepository;
            _environment = environment;
        }

        public async Task<List<TestimonialResponseVM>> GetAllTestimonials()
            => await _testimonialRepository.GetAllTestimonials();

        public async Task<List<TestimonialResponseVM>> GetFeaturedTestimonials()
            => await _testimonialRepository.GetFeaturedTestimonials();

        public async Task<TestimonialResponseVM> CreateTestimonial(TestimonialRequestVM request, string userId)
        {
            string imageUrl = await SaveImage(request.Photo);
            return await _testimonialRepository.CreateTestimonial(request, userId, imageUrl);
        }

        public async Task<bool> UpdateTestimonial(int id, TestimonialRequestVM request, string userId)
        {
            string imageUrl = await SaveImage(request.Photo);
            return await _testimonialRepository.UpdateTestimonial(id, request, userId, imageUrl);
        }

        public async Task<bool> DeleteTestimonial(int id)
            => await _testimonialRepository.DeleteTestimonial(id);

        private async Task<string> SaveImage(IFormFile photo)
        {
            if (photo == null || photo.Length == 0) return null;

            string uploadsFolder = Path.Combine(_environment.WebRootPath, "uploads", "testimonials");
            if (!Directory.Exists(uploadsFolder))
            {
                Directory.CreateDirectory(uploadsFolder);
            }

            string uniqueFileName = Guid.NewGuid().ToString() + "_" + photo.FileName;
            string filePath = Path.Combine(uploadsFolder, uniqueFileName);

            using (var fileStream = new FileStream(filePath, FileMode.Create))
            {
                await photo.CopyToAsync(fileStream);
            }

            return "/uploads/testimonials/" + uniqueFileName;
        }
    }
}
