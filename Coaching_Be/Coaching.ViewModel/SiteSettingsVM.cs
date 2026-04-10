using System.ComponentModel.DataAnnotations;

namespace Coaching.ViewModel
{
    public class SiteSettingUpdateVM
    {
        [Required] public string SettingKey { get; set; }
        [Required] public string SettingValue { get; set; }
    }

    public class SiteSettingsBulkUpdateVM
    {
        public List<SiteSettingUpdateVM> Settings { get; set; }
    }

    public class SiteSettingResponseVM
    {
        public int Id { get; set; }
        public string SettingKey { get; set; }
        public string SettingValue { get; set; }
        public string Description { get; set; }
        public string Group { get; set; }
    }

    public class SiteSettingsListResponse : BaseResponse
    {
        public List<SiteSettingResponseVM> ResponseData { get; set; }
    }

    public class SiteSettingsGroupResponse : BaseResponse
    {
        public Dictionary<string, string> ResponseData { get; set; }
    }
}
