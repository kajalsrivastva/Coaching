using Coaching.DataModel.Data;
using Coaching.DataModel.Model;
using Coaching.Repositories.Abstract;
using Coaching.ViewModel;
using Microsoft.EntityFrameworkCore;

namespace Coaching.Repositories.Concrete
{
    public class TestimonialRepository : ITestimonialRepository
    {
        private readonly ApplicationDbContext _context;
        public TestimonialRepository(ApplicationDbContext context) => _context = context;

        public async Task<List<TestimonialResponseVM>> GetAllTestimonials()
        {
            return await _context.Testimonials
                .Where(t => t.IsActive)
                .OrderBy(t => t.DisplayOrder)
                .Select(t => new TestimonialResponseVM
                {
                    Id = t.Id,
                    StudentName = t.StudentName,
                    ClassYear = t.ClassYear,
                    PhysicsScore = t.PhysicsScore,
                    MathScore = t.MathScore,
                    TotalScore = t.TotalScore,
                    ChemistryScore = t.ChemistryScore,
                    BiologyScore = t.BiologyScore,
                    EnglishScore = t.EnglishScore,
                    HindiScore = t.HindiScore,
                    ScienceScore = t.ScienceScore,
                    SocialSciScore = t.SocialSciScore,
                    SanskritScore = t.SanskritScore,
                    CustomScoresJson = t.CustomScoresJson,
                    ImageUrl = t.ImageUrl,
                    Content = t.Content,
                    Rating = t.Rating,
                    DisplayOrder = t.DisplayOrder,
                    IsFeatured = t.IsFeatured
                })
                .ToListAsync();
        }

        public async Task<List<TestimonialResponseVM>> GetFeaturedTestimonials()
        {
            return await _context.Testimonials
                .Where(t => t.IsActive && t.IsFeatured.Value)
                .OrderBy(t => t.DisplayOrder)
                .Select(t => new TestimonialResponseVM
                {
                    Id = t.Id,
                    StudentName = t.StudentName,
                    ClassYear = t.ClassYear,
                    PhysicsScore = t.PhysicsScore,
                    MathScore = t.MathScore,
                    TotalScore = t.TotalScore,
                    ChemistryScore = t.ChemistryScore,
                    BiologyScore = t.BiologyScore,
                    EnglishScore = t.EnglishScore,
                    HindiScore = t.HindiScore,
                    ScienceScore = t.ScienceScore,
                    SocialSciScore = t.SocialSciScore,
                    SanskritScore = t.SanskritScore,
                    CustomScoresJson = t.CustomScoresJson,
                    ImageUrl = t.ImageUrl,
                    Content = t.Content,
                    Rating = t.Rating,
                    DisplayOrder = t.DisplayOrder,
                    IsFeatured = t.IsFeatured
                })
                .ToListAsync();
        }

        public async Task<TestimonialResponseVM> CreateTestimonial(TestimonialRequestVM request, string userId, string imageUrl)
        {
            var t = new Testimonial
            {
                StudentName = request.StudentName,
                ClassYear = request.ClassYear,
                PhysicsScore = request.PhysicsScore,
                MathScore = request.MathScore,
                TotalScore = request.TotalScore,
                ChemistryScore = request.ChemistryScore,
                BiologyScore = request.BiologyScore,
                EnglishScore = request.EnglishScore,
                HindiScore = request.HindiScore,
                ScienceScore = request.ScienceScore,
                SocialSciScore = request.SocialSciScore,
                SanskritScore = request.SanskritScore,
                CustomScoresJson = request.CustomScoresJson,
                ImageUrl = imageUrl,
                Content = request.Content,
                Rating = request.Rating,
                DisplayOrder = request.DisplayOrder,
                IsFeatured = request.IsFeatured,
                CreatedUserId = userId,
                CreatedDate = DateTime.UtcNow,
                IsActive = true
            };
            _context.Testimonials.Add(t);
            await _context.SaveChangesAsync();

            return new TestimonialResponseVM
            {
                Id = t.Id,
                StudentName = t.StudentName,
                ClassYear = t.ClassYear,
                PhysicsScore = t.PhysicsScore,
                MathScore = t.MathScore,
                TotalScore = t.TotalScore,
                ChemistryScore = t.ChemistryScore,
                BiologyScore = t.BiologyScore,
                EnglishScore = t.EnglishScore,
                HindiScore = t.HindiScore,
                ScienceScore = t.ScienceScore,
                SocialSciScore = t.SocialSciScore,
                SanskritScore = t.SanskritScore,
                CustomScoresJson = t.CustomScoresJson,
                ImageUrl = t.ImageUrl,
                Content = t.Content,
                Rating = t.Rating,
                DisplayOrder = t.DisplayOrder,
                IsFeatured = t.IsFeatured
            };
        }

        public async Task<bool> UpdateTestimonial(int id, TestimonialRequestVM request, string userId, string imageUrl)
        {
            var t = await _context.Testimonials.FirstOrDefaultAsync(x => x.Id == id && x.IsActive);
            if (t == null) return false;

            t.StudentName = request.StudentName;
            t.ClassYear = request.ClassYear;
            t.PhysicsScore = request.PhysicsScore;
            t.MathScore = request.MathScore;
            t.TotalScore = request.TotalScore;
            t.ChemistryScore = request.ChemistryScore;
            t.BiologyScore = request.BiologyScore;
            t.EnglishScore = request.EnglishScore;
            t.HindiScore = request.HindiScore;
            t.ScienceScore = request.ScienceScore;
            t.SocialSciScore = request.SocialSciScore;
            t.SanskritScore = request.SanskritScore;
            t.CustomScoresJson = request.CustomScoresJson;
            if (!string.IsNullOrEmpty(imageUrl))
            {
                t.ImageUrl = imageUrl;
            }
            t.Content = request.Content;
            t.Rating = request.Rating;
            t.DisplayOrder = request.DisplayOrder;
            t.IsFeatured = request.IsFeatured;
            t.ModifiedUserId = userId;
            t.ModifiedDate = DateTime.UtcNow;

            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<bool> DeleteTestimonial(int id)
        {
            var t = await _context.Testimonials.FirstOrDefaultAsync(x => x.Id == id && x.IsActive);
            if (t == null) return false;
            t.IsActive = false;
            t.ModifiedDate = DateTime.UtcNow;
            return await _context.SaveChangesAsync() > 0;
        }
    }
}
