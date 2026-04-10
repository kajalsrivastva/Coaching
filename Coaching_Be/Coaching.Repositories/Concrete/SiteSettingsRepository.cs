using Coaching.DataModel.Data;
using Coaching.Repositories.Abstract;
using Coaching.ViewModel;
using Microsoft.EntityFrameworkCore;

namespace Coaching.Repositories.Concrete
{
    public class SiteSettingsRepository : ISiteSettingsRepository
    {
        private readonly ApplicationDbContext _context;
        public SiteSettingsRepository(ApplicationDbContext context) => _context = context;

        public async Task<List<SiteSettingResponseVM>> GetAllSettings()
        {
            return await _context.SiteSettings
                .Where(s => s.IsActive)
                .Select(s => new SiteSettingResponseVM
                {
                    Id = s.Id,
                    SettingKey = s.SettingKey,
                    SettingValue = s.SettingValue,
                    Description = s.Description,
                    Group = s.Group
                })
                .ToListAsync();
        }

        public async Task<Dictionary<string, string>> GetSettingsByGroup(string group)
        {
            return await _context.SiteSettings
                .Where(s => s.IsActive && s.Group == group)
                .ToDictionaryAsync(s => s.SettingKey, s => s.SettingValue);
        }

        public async Task<bool> UpdateSetting(string key, string value, string userId)
        {
            var setting = await _context.SiteSettings.FirstOrDefaultAsync(s => s.SettingKey == key && s.IsActive);
            if (setting == null) return false;

            setting.SettingValue = value;
            setting.ModifiedUserId = userId;
            setting.ModifiedDate = DateTime.UtcNow;

            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<bool> BulkUpdateSettings(Dictionary<string, string> settings, string userId)
        {
            var keys = settings.Keys.ToList();
            var records = await _context.SiteSettings
                .Where(s => keys.Contains(s.SettingKey) && s.IsActive)
                .ToListAsync();

            foreach (var record in records)
            {
                record.SettingValue = settings[record.SettingKey];
                record.ModifiedUserId = userId;
                record.ModifiedDate = DateTime.UtcNow;
            }

            return await _context.SaveChangesAsync() > 0;
        }
    }
}
