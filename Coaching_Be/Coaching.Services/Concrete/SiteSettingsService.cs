using Coaching.Repositories.Abstract;
using Coaching.Services.Abstract;
using Coaching.ViewModel;

namespace Coaching.Services.Concrete
{
    public class SiteSettingsService : ISiteSettingsService
    {
        private readonly ISiteSettingsRepository _settingsRepository;
        public SiteSettingsService(ISiteSettingsRepository settingsRepository)
            => _settingsRepository = settingsRepository;

        public async Task<List<SiteSettingResponseVM>> GetAllSettings()
            => await _settingsRepository.GetAllSettings();

        public async Task<Dictionary<string, string>> GetSettingsByGroup(string group)
            => await _settingsRepository.GetSettingsByGroup(group);

        public async Task<bool> UpdateSetting(SiteSettingUpdateVM request, string userId)
            => await _settingsRepository.UpdateSetting(request.SettingKey, request.SettingValue, userId);

        public async Task<bool> BulkUpdateSettings(SiteSettingsBulkUpdateVM request, string userId)
        {
            var dict = request.Settings.ToDictionary(s => s.SettingKey, s => s.SettingValue);
            return await _settingsRepository.BulkUpdateSettings(dict, userId);
        }
    }
}
