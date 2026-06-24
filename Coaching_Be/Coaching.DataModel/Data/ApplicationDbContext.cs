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
        public DbSet<FeePayment> FeePayments { get; set; }
        public DbSet<Attendance> Attendances { get; set; }
        public DbSet<MockTest> MockTests { get; set; }
        public DbSet<TestQuestion> TestQuestions { get; set; }
        public DbSet<TestAttempt> TestAttempts { get; set; }

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);

            // Fix multiple cascade paths for Attendance
            builder.Entity<Attendance>()
                .HasOne(a => a.Batch)
                .WithMany()
                .HasForeignKey(a => a.BatchId)
                .OnDelete(DeleteBehavior.Restrict);

            builder.Entity<Attendance>()
                .HasOne(a => a.Enrollment)
                .WithMany()
                .HasForeignKey(a => a.EnrollmentId)
                .OnDelete(DeleteBehavior.Restrict);

            // Fix multiple cascade paths for TestAttempt
            builder.Entity<TestAttempt>()
                .HasOne(t => t.AppUser)
                .WithMany()
                .HasForeignKey(t => t.AppUserId)
                .OnDelete(DeleteBehavior.Restrict);

            builder.Entity<TestAttempt>()
                .HasOne(t => t.MockTest)
                .WithMany()
                .HasForeignKey(t => t.MockTestId)
                .OnDelete(DeleteBehavior.Restrict);

            // Seed default site settings
            // builder.Entity<SiteSettings>().HasData(...);
        }
    }
}
