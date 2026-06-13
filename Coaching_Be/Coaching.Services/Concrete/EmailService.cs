using System.Net;
using System.Net.Mail;
using System.Threading.Tasks;
using Coaching.Core.Helper;
using Coaching.Services.Abstract;
using Microsoft.Extensions.Options;

namespace Coaching.Services.Concrete
{
    public class EmailService : IEmailService
    {
        private readonly SmtpSettings _smtpSettings;

        public EmailService(IOptions<SmtpSettings> smtpSettings)
        {
            _smtpSettings = smtpSettings.Value;
        }

        public async Task SendEmailAsync(string to, string subject, string htmlBody)
        {
            try
            {
                using var mailMessage = new MailMessage();
                mailMessage.From = new MailAddress(_smtpSettings.SenderEmail, _smtpSettings.SenderName);
                mailMessage.To.Add(to);
                mailMessage.Subject = subject;
                mailMessage.Body = htmlBody;
                mailMessage.IsBodyHtml = true;

                using var smtpClient = new SmtpClient(_smtpSettings.Host, _smtpSettings.Port);
                smtpClient.Credentials = new NetworkCredential(_smtpSettings.Username, _smtpSettings.Password);
                smtpClient.EnableSsl = _smtpSettings.EnableSsl;

                await smtpClient.SendMailAsync(mailMessage);
            }
            catch (Exception ex)
            {
                // In a real application, you might want to log this exception
                Console.WriteLine($"Error sending email to {to}: {ex.Message}");
            }
        }
    }
}
