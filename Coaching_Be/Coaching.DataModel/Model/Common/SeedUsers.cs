using Coaching.Core.Helper;
using Coaching.DataModel.Data;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.DependencyInjection;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Coaching.DataModel.Model.Common
{
    public class SeedUsers
    {
        public static async Task SeedDataAsync(IServiceProvider serviceProvider)
        {
            using var scope = serviceProvider.CreateScope();
            var roleManager = scope.ServiceProvider.GetRequiredService<RoleManager<ApplicationRole>>();
            var userManager = scope.ServiceProvider.GetRequiredService<UserManager<ApplicationUser>>();
            var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();

            //seed roles using description attribute
            foreach (Roles role in Enum.GetValues(typeof(Roles))){
                var roleName = EnumHelper.GetEnumDescription(role);
                if (!await roleManager.RoleExistsAsync(roleName))
                {
                }
                    await roleManager.CreateAsync(new ApplicationRole { Name = roleName });
            }

            // Seed site settings if none exist, or add missing ones
            var existingKeys = context.SiteSettings.Select(s => s.SettingKey).ToHashSet();
            var settingsToSeed = new List<SiteSettings>
            {
                new SiteSettings { SettingKey = "site_notification", SettingValue = "नया बैच 2 अप्रैल 2026 से शुरू हो रहा है! 11th & 12th Physics & Math के लिए आज ही अपना रजिस्ट्रेशन करवाएं। सीट्स सीमित हैं!", Group = "general", Description = "Top Announcement Banner Notification", CreatedDate = DateTime.UtcNow, IsActive = true },
                new SiteSettings { SettingKey = "hero_badge", SettingValue = "नया बैच शुरू हो रहा है - 2026", Group = "hero", Description = "Hero Section Badge text", CreatedDate = DateTime.UtcNow, IsActive = true },
                new SiteSettings { SettingKey = "hero_title", SettingValue = "PCC - Subodh Srivastava Sir", Group = "hero", Description = "Hero Section Title", CreatedDate = DateTime.UtcNow, IsActive = true },
                new SiteSettings { SettingKey = "hero_subtitle", SettingValue = "Class 10th & 12th Physics & Math के लिए सर्वश्रेष्ठ coaching", Group = "hero", Description = "Hero Subtitle", CreatedDate = DateTime.UtcNow, IsActive = true },
                new SiteSettings { SettingKey = "hero_description", SettingValue = "प्रत्येक वर्ष की तरह इस वर्ष भी Ramnagar क्षेत्र में सफलता का परचम लहराने के बाद, चलो साथ मिलकर सफलता के नए milestone स्थापित करें!", Group = "hero", Description = "Hero Description", CreatedDate = DateTime.UtcNow, IsActive = true },
                new SiteSettings { SettingKey = "contact_phone", SettingValue = "9934457741", Group = "contact", Description = "Contact Phone Number", CreatedDate = DateTime.UtcNow, IsActive = true },
                new SiteSettings { SettingKey = "contact_email", SettingValue = "info@pcccoaching.com", Group = "contact", Description = "Contact Email", CreatedDate = DateTime.UtcNow, IsActive = true },
                new SiteSettings { SettingKey = "contact_address", SettingValue = "Ramnagar, Bihar", Group = "contact", Description = "Address", CreatedDate = DateTime.UtcNow, IsActive = true },
                new SiteSettings { SettingKey = "teacher_name", SettingValue = "Subodh Srivastava Sir", Group = "about", Description = "Teacher Name", CreatedDate = DateTime.UtcNow, IsActive = true },
                new SiteSettings { SettingKey = "teacher_photo", SettingValue = "/subodh-sir.png", Group = "about", Description = "Teacher Photo URL", CreatedDate = DateTime.UtcNow, IsActive = true },
                new SiteSettings { SettingKey = "teacher_experience", SettingValue = "10+", Group = "about", Description = "Years of Experience", CreatedDate = DateTime.UtcNow, IsActive = true },
                new SiteSettings { SettingKey = "teacher_students", SettingValue = "500+", Group = "about", Description = "Total Students Served", CreatedDate = DateTime.UtcNow, IsActive = true },
                new SiteSettings { SettingKey = "teacher_results", SettingValue = "95%", Group = "about", Description = "Success Rate", CreatedDate = DateTime.UtcNow, IsActive = true },
                new SiteSettings { SettingKey = "about_text", SettingValue = "PCC (Premier Coaching Centre) Ramnagar क्षेत्र का सबसे भरोसेमंद coaching institute है। Subodh Srivastava Sir के मार्गदर्शन में सैकड़ों छात्रों ने अपने सपने पूरे किए हैं। हमारी teaching methodology concept-based है जो students को deep understanding देती है।", Group = "about", Description = "About Paragraph Text", CreatedDate = DateTime.UtcNow, IsActive = true },
                new SiteSettings { SettingKey = "about_highlights", SettingValue = "10+ वर्षों का अनुभव Physics & Math पढ़ाने का | Ramnagar क्षेत्र में सर्वश्रेष्ठ परिणाम | Concept-based teaching methodology | Regular tests और performance tracking | Doubt clearing sessions daily | Study material provided", Group = "about", Description = "About Highlights (separated by |)", CreatedDate = DateTime.UtcNow, IsActive = true },
                new SiteSettings { SettingKey = "brand_full_name", SettingValue = "Premier Coaching Centre", Group = "general", Description = "Coaching Full Name", CreatedDate = DateTime.UtcNow, IsActive = true },
                new SiteSettings { SettingKey = "brand_short_name", SettingValue = "PCC", Group = "general", Description = "Coaching Short Name", CreatedDate = DateTime.UtcNow, IsActive = true },
                new SiteSettings { SettingKey = "brand_subjects", SettingValue = "Physics & Math", Group = "general", Description = "Coaching Subjects", CreatedDate = DateTime.UtcNow, IsActive = true },
                new SiteSettings { SettingKey = "partner_full_name", SettingValue = "ACC - Akash Coaching", Group = "general", Description = "Partner Coaching Full Name", CreatedDate = DateTime.UtcNow, IsActive = true },
                new SiteSettings { SettingKey = "partner_short_name", SettingValue = "ACC", Group = "general", Description = "Partner Coaching Short Name", CreatedDate = DateTime.UtcNow, IsActive = true },
                new SiteSettings { SettingKey = "partner_teacher_name", SettingValue = "Rupesh Rai Sir", Group = "general", Description = "Partner Coaching Teacher Name", CreatedDate = DateTime.UtcNow, IsActive = true },
                new SiteSettings { SettingKey = "partner_subjects", SettingValue = "Chemistry & Biology", Group = "general", Description = "Partner Coaching Subjects", CreatedDate = DateTime.UtcNow, IsActive = true },
                new SiteSettings { SettingKey = "partner_phone", SettingValue = "8319348454", Group = "contact", Description = "Rupesh Sir's Phone Number", CreatedDate = DateTime.UtcNow, IsActive = true }
            };
            foreach (var setting in settingsToSeed)
            {
                if (!existingKeys.Contains(setting.SettingKey))
                {
                    context.SiteSettings.Add(setting);
                }
            }
            await context.SaveChangesAsync();

            //Seed default users 
            var adminEmail = "admin@pcccoaching.com";
            var adminUser = await userManager.FindByEmailAsync(adminEmail);
            if (adminUser == null)
            {
                var user = new ApplicationUser
                {
                    UserName = adminEmail,
                    Email = adminEmail,
                    EmailConfirmed = true,
                    IsActive = true,
                    PhoneNumber = "9934457741"
                };
                var result = await userManager.CreateAsync(user, "Admin@123");
                if (result.Succeeded)
                {
                    await userManager.AddToRoleAsync(user, EnumHelper.GetEnumDescription(Roles.Admin));
                    var appUsers = new AppUsers()
                    {
                        FirstName = "Subodh",
                        LastName = "Sir",
                        AspNetUserId = user.Id,
                        IsActive = true,
                        CreatedDate = DateTime.Now
                    };
                    context.AppUsers.Add(appUsers);
                    await context.SaveChangesAsync(); 
                }
            }
        }
    }
}
