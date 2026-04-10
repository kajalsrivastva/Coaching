using Coaching.DataModel.Model.Common;
using System.ComponentModel.DataAnnotations;

namespace Coaching.DataModel.Model
{
    /// <summary>
    /// Admin-controlled site content (Hero section, About text, contact info, etc.)
    /// </summary>
    public class SiteSettings : BaseDBModel
    {
        [Key]
        public int Id { get; set; }

        [Required, MaxLength(100)]
        public string SettingKey { get; set; }   // e.g. "hero_title", "contact_phone"

        public string SettingValue { get; set; }

        [MaxLength(200)]
        public string Description { get; set; }  // Admin-friendly label

        [MaxLength(50)]
        public string Group { get; set; }        // "hero", "about", "contact", "general"
    }
}
