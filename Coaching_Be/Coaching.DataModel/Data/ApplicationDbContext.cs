using Coaching.DataModel.Model;
using Coaching.DataModel.Model.Common;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace Coaching.DataModel.Data
{
    public class ApplicationDbContext : IdentityDbContext<ApplicationUser, ApplicationRole, string>
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options) { }

        public DbSet<AppUsers> AppUsers { get; set; }
        public DbSet<Course> Courses { get; set; }
        public DbSet<Batch> Batches { get; set; }
        public DbSet<Enrollment> Enrollments { get; set; }
        public DbSet<Testimonial> Testimonials { get; set; }
        public DbSet<ContactQuery> ContactQueries { get; set; }
        public DbSet<SiteSettings> SiteSettings { get; set; }
        public DbSet<StudyMaterial> StudyMaterials { get; set; }
        public DbSet<DoubtQuery> DoubtQueries { get; set; }

        //protected override void OnModelCreating(ModelBuilder builder)
        //{
        //    base.OnModelCreating(builder);

        //    // Seed default site settings
        //    builder.Entity<SiteSettings>().HasData(
        //        new SiteSettings { Id = 1, SettingKey = "hero_title", SettingValue = "PCC - Subodh Sir", Group = "hero", Description = "Hero Section Title", CreatedDate = DateTime.UtcNow, IsActive = true },
        //        new SiteSettings { Id = 2, SettingKey = "hero_subtitle", SettingValue = "Class 11th Physics & Math के लिए सर्वश्रेष्ठ कोचिंग", Group = "hero", Description = "Hero Subtitle", CreatedDate = DateTime.UtcNow, IsActive = true },
        //        new SiteSettings { Id = 3, SettingKey = "contact_phone", SettingValue = "9934457741", Group = "contact", Description = "Contact Phone Number", CreatedDate = DateTime.UtcNow, IsActive = true },
        //        new SiteSettings { Id = 4, SettingKey = "contact_email", SettingValue = "info@pcccoaching.com", Group = "contact", Description = "Contact Email", CreatedDate = DateTime.UtcNow, IsActive = true },
        //        new SiteSettings { Id = 5, SettingKey = "contact_address", SettingValue = "Ramnagar, Bihar", Group = "contact", Description = "Address", CreatedDate = DateTime.UtcNow, IsActive = true },
        //        new SiteSettings { Id = 6, SettingKey = "about_description", SettingValue = "PCC (Prabhat Coaching Centre) Ramnagar क्षेत्र का सबसे भरोसेमंद coaching institute है।", Group = "about", Description = "About Description", CreatedDate = DateTime.UtcNow, IsActive = true },
        //        new SiteSettings { Id = 7, SettingKey = "total_students", SettingValue = "500+", Group = "general", Description = "Total Students Count", CreatedDate = DateTime.UtcNow, IsActive = true },
        //        new SiteSettings { Id = 8, SettingKey = "years_experience", SettingValue = "10+", Group = "general", Description = "Years of Experience", CreatedDate = DateTime.UtcNow, IsActive = true },
        //        new SiteSettings { Id = 9, SettingKey = "success_rate", SettingValue = "95%", Group = "general", Description = "Success Rate", CreatedDate = DateTime.UtcNow, IsActive = true }
        //    );
        //}
    }
}
