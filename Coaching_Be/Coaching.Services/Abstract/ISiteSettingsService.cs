using Coaching.ViewModel;

namespace Coaching.Services.Abstract
{
    public interface ISiteSettingsService
    {
        Task<List<SiteSettingResponseVM>> GetAllSettings();
        Task<Dictionary<string, string>> GetSettingsByGroup(string group);
        Task<bool> UpdateSetting(SiteSettingUpdateVM request, string userId);
        Task<bool> BulkUpdateSettings(SiteSettingsBulkUpdateVM request, string userId);
    }
}
