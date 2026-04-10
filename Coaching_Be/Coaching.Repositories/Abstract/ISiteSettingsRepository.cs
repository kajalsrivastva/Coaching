using Coaching.ViewModel;

namespace Coaching.Repositories.Abstract
{
    public interface ISiteSettingsRepository
    {
        Task<List<SiteSettingResponseVM>> GetAllSettings();
        Task<Dictionary<string, string>> GetSettingsByGroup(string group);
        Task<bool> UpdateSetting(string key, string value, string userId);
        Task<bool> BulkUpdateSettings(Dictionary<string, string> settings, string userId);
    }
}
