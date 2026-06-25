using Coaching.DataModel.Data;
using Coaching.DataModel.Model;
using Coaching.Repositories.Abstract;
using Coaching.ViewModel;
using Microsoft.EntityFrameworkCore;

namespace Coaching.Repositories.Concrete
{
    public class CourseRepository : ICourseRepository
    {
        private readonly ApplicationDbContext _context;
        public CourseRepository(ApplicationDbContext context) => _context = context;

        public async Task<List<CourseResponseVM>> GetAllCourses()
        {
            return await _context.Courses
                .Where(c => c.IsActive)
                .OrderBy(c => c.DisplayOrder)
                .Select(c => new CourseResponseVM
                {
                    Id = c.Id,
                    Title = c.Title,
                    Description = c.Description,
                    ShortDescription = c.ShortDescription,
                    Subject = c.Subject,
                    ClassName = c.ClassName,
                    Fee = c.Fee,
                    FeeType = c.FeeType,
                    Duration = c.Duration,
                    BadgeText = c.BadgeText,
                    DisplayOrder = c.DisplayOrder,
                    Mode = c.Mode,
                    HighlightPoints = c.HighlightPoints,
                    ImageUrl = c.ImageUrl,
                    IsPublished = c.IsPublished,
                    IsComboCourse = c.IsComboCourse,
                    Batches = _context.Batches
                        .Where(b => b.CourseId == c.Id && b.IsActive)
                        .Select(b => new BatchResponseVM
                        {
                            Id = b.Id,
                            BatchName = b.BatchName,
                            CourseId = b.CourseId,
                            CourseName = c.Title,
                            StartDate = b.StartDate,
                            EndDate = b.EndDate,
                            TotalSeats = b.TotalSeats,
                            FilledSeats = b.FilledSeats,
                            Status = b.Status,
                            Schedule = b.Schedule,
                            LiveClassLink = b.LiveClassLink,
                            InstructorName = b.InstructorName,
                            EnrollmentDeadline = b.EnrollmentDeadline
                        }).ToList()
                })
                .ToListAsync();
        }

        public async Task<CourseResponseVM> GetCourseById(int id)
        {
            return await _context.Courses
                .Where(c => c.Id == id && c.IsActive)
                .Select(c => new CourseResponseVM
                {
                    Id = c.Id,
                    Title = c.Title,
                    Description = c.Description,
                    ShortDescription = c.ShortDescription,
                    Subject = c.Subject,
                    ClassName = c.ClassName,
                    Fee = c.Fee,
                    FeeType = c.FeeType,
                    Duration = c.Duration,
                    BadgeText = c.BadgeText,
                    DisplayOrder = c.DisplayOrder,
                    Mode = c.Mode,
                    HighlightPoints = c.HighlightPoints,
                    ImageUrl = c.ImageUrl,
                    IsPublished = c.IsPublished,
                    IsComboCourse = c.IsComboCourse,
                    Batches = _context.Batches
                        .Where(b => b.CourseId == c.Id && b.IsActive)
                        .Select(b => new BatchResponseVM
                        {
                            Id = b.Id,
                            BatchName = b.BatchName,
                            CourseId = b.CourseId,
                            CourseName = c.Title,
                            StartDate = b.StartDate,
                            EndDate = b.EndDate,
                            TotalSeats = b.TotalSeats,
                            FilledSeats = b.FilledSeats,
                            Status = b.Status,
                            Schedule = b.Schedule,
                            LiveClassLink = b.LiveClassLink,
                            InstructorName = b.InstructorName,
                            EnrollmentDeadline = b.EnrollmentDeadline
                        }).ToList()
                })
                .FirstOrDefaultAsync();
        }

        public async Task<CourseResponseVM> CreateCourse(CourseRequestVM request, string userId)
        {
            var course = new Course
            {
                Title = request.Title,
                Description = request.Description,
                ShortDescription = request.ShortDescription,
                Subject = request.Subject,
                ClassName = request.ClassName,
                Fee = request.Fee,
                FeeType = request.FeeType ?? "One-Time",
                Duration = request.Duration,
                BadgeText = request.BadgeText,
                DisplayOrder = request.DisplayOrder,
                Mode = request.Mode ?? "Both",
                HighlightPoints = request.HighlightPoints,
                ImageUrl = request.ImageUrl,
                IsPublished = request.IsPublished,
                IsComboCourse = request.IsComboCourse,
                CreatedUserId = userId,
                CreatedDate = DateTime.UtcNow,
                IsActive = true
            };
            _context.Courses.Add(course);
            await _context.SaveChangesAsync();
            return await GetCourseById(course.Id);
        }

        public async Task<bool> UpdateCourse(int id, CourseRequestVM request, string userId)
        {
            var course = await _context.Courses.FirstOrDefaultAsync(c => c.Id == id && c.IsActive);
            if (course == null) return false;

            course.Title = request.Title;
            course.Description = request.Description;
            course.ShortDescription = request.ShortDescription;
            course.Subject = request.Subject;
            course.ClassName = request.ClassName;
            course.Fee = request.Fee;
            course.FeeType = request.FeeType ?? "One-Time";
            course.Duration = request.Duration;
            course.BadgeText = request.BadgeText;
            course.DisplayOrder = request.DisplayOrder;
            course.Mode = request.Mode ?? "Both";
            course.HighlightPoints = request.HighlightPoints;
            course.ImageUrl = request.ImageUrl;
            course.IsPublished = request.IsPublished;
            course.IsComboCourse = request.IsComboCourse;
            course.ModifiedUserId = userId;
            course.ModifiedDate = DateTime.UtcNow;

            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<bool> DeleteCourse(int id)
        {
            var course = await _context.Courses.FirstOrDefaultAsync(c => c.Id == id && c.IsActive);
            if (course == null) return false;
            course.IsActive = false;
            course.ModifiedDate = DateTime.UtcNow;
            return await _context.SaveChangesAsync() > 0;
        }
    }
}
