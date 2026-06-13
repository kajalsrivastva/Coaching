using Coaching.DataModel.Data;
using Coaching.DataModel.Model;
using Coaching.Repositories.Abstract;
using Coaching.ViewModel;
using Microsoft.EntityFrameworkCore;

namespace Coaching.Repositories.Concrete
{
    public class ContactQueryRepository : IContactQueryRepository
    {
        private readonly ApplicationDbContext _context;
        public ContactQueryRepository(ApplicationDbContext context) => _context = context;

        public async Task<List<ContactQueryResponseVM>> GetAllContactQueries()
        {
            return await _context.ContactQueries
                .Where(c => c.IsActive)
                .OrderByDescending(c => c.CreatedDate)
                .Select(c => new ContactQueryResponseVM
                {
                    Id = c.Id,
                    Name = c.Name,
                    Phone = c.Phone,
                    Message = c.Message,
                    Status = c.Status,
                    AdminNotes = c.AdminNotes,
                    CreatedDate = c.CreatedDate
                })
                .ToListAsync();
        }

        public async Task<bool> CreateContactQuery(ContactQueryRequestVM request)
        {
            var query = new ContactQuery
            {
                Name = request.Name,
                Phone = request.Phone,
                Message = request.Message,
                Status = "New",
                CreatedDate = DateTime.UtcNow,
                IsActive = true
            };
            _context.ContactQueries.Add(query);
            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<bool> UpdateContactQueryStatus(int id, string status, string adminNotes, string adminUserId)
        {
            var query = await _context.ContactQueries.FirstOrDefaultAsync(c => c.Id == id && c.IsActive);
            if (query == null) return false;

            query.Status = status;
            query.AdminNotes = adminNotes;
            query.ModifiedUserId = adminUserId;
            query.ModifiedDate = DateTime.UtcNow;

            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<bool> DeleteContactQuery(int id, string adminUserId)
        {
            var query = await _context.ContactQueries.FirstOrDefaultAsync(c => c.Id == id && c.IsActive);
            if (query == null) return false;

            query.IsActive = false;
            query.ModifiedUserId = adminUserId;
            query.ModifiedDate = DateTime.UtcNow;

            return await _context.SaveChangesAsync() > 0;
        }
    }
}
