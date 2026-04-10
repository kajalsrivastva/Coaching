using System.ComponentModel.DataAnnotations;

namespace Coaching.ViewModel
{
    public class ContactQueryRequestVM
    {
        [Required] public string Name { get; set; }
        [Required, Phone] public string Phone { get; set; }
        public string Message { get; set; }
    }

    public class ContactQueryStatusUpdateVM
    {
        [Required] public int Id { get; set; }
        [Required] public string Status { get; set; } // New, Contacted, Resolved
        public string AdminNotes { get; set; }
    }

    public class ContactQueryResponseVM
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Phone { get; set; }
        public string Message { get; set; }
        public string Status { get; set; }
        public string AdminNotes { get; set; }
        public DateTime CreatedDate { get; set; }
    }

    public class ContactQueryListResponse : BaseResponse
    {
        public List<ContactQueryResponseVM> ResponseData { get; set; }
    }
}
