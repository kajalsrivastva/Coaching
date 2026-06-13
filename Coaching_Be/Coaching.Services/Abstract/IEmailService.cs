using System.Threading.Tasks;

namespace Coaching.Services.Abstract
{
    public interface IEmailService
    {
        Task SendEmailAsync(string to, string subject, string htmlBody);
    }
}
