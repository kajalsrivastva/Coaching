using Coaching.DataModel.Data;
using Coaching.DataModel.Model;
using Coaching.Repositories.Abstract;
using Coaching.ViewModel;
using Microsoft.EntityFrameworkCore;

namespace Coaching.Repositories.Concrete
{
    public class StudyMaterialRepository : IStudyMaterialRepository
    {
        private readonly ApplicationDbContext _context;
        public StudyMaterialRepository(ApplicationDbContext context) => _context = context;

        public async Task<List<StudyMaterialResponseVM>> GetAll()
        {
            return await _context.StudyMaterials
                .Where(s => s.IsActive)
                .OrderBy(s => s.DisplayOrder)
                .Select(s => new StudyMaterialResponseVM
                {
                    Id = s.Id,
                    CourseId = s.CourseId,
                    CourseTitle = s.Course.Title,
                    Title = s.Title,
                    Description = s.Description,
                    Type = s.Type,
                    FileUrl = s.FileUrl,
                    AccessMode = s.AccessMode,
                    DisplayOrder = s.DisplayOrder
                })
                .ToListAsync();
        }

        public async Task<List<StudyMaterialResponseVM>> GetByCourseId(int courseId)
        {
            return await _context.StudyMaterials
                .Where(s => s.CourseId == courseId && s.IsActive)
                .OrderBy(s => s.DisplayOrder)
                .Select(s => new StudyMaterialResponseVM
                {
                    Id = s.Id,
                    CourseId = s.CourseId,
                    CourseTitle = s.Course.Title,
                    Title = s.Title,
                    Description = s.Description,
                    Type = s.Type,
                    FileUrl = s.FileUrl,
                    AccessMode = s.AccessMode,
                    DisplayOrder = s.DisplayOrder
                })
                .ToListAsync();
        }

        public async Task<StudyMaterialResponseVM> Create(StudyMaterialRequestVM request, string userId)
        {
            var material = new StudyMaterial
            {
                CourseId = request.CourseId,
                Title = request.Title,
                Description = request.Description,
                Type = request.Type,
                FileUrl = request.FileUrl,
                AccessMode = request.AccessMode,
                DisplayOrder = request.DisplayOrder,
                CreatedUserId = userId,
                CreatedDate = DateTime.UtcNow,
                IsActive = true
            };
            _context.StudyMaterials.Add(material);
            await _context.SaveChangesAsync();

            return new StudyMaterialResponseVM
            {
                Id = material.Id,
                CourseId = material.CourseId,
                Title = material.Title,
                Description = material.Description,
                Type = material.Type,
                FileUrl = material.FileUrl,
                AccessMode = material.AccessMode,
                DisplayOrder = material.DisplayOrder
            };
        }

        public async Task<bool> Delete(int id)
        {
            var m = await _context.StudyMaterials.FirstOrDefaultAsync(s => s.Id == id && s.IsActive);
            if (m == null) return false;
            m.IsActive = false;
            m.ModifiedDate = DateTime.UtcNow;
            return await _context.SaveChangesAsync() > 0;
        }
    }
}
