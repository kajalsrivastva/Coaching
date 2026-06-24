using Coaching.DataModel.Data;
using Coaching.DataModel.Model;
using Coaching.Repositories.Abstract;
using Coaching.ViewModel;
using Microsoft.EntityFrameworkCore;

namespace Coaching.Repositories.Concrete
{
    public class FeePaymentRepository : IFeePaymentRepository
    {
        private readonly ApplicationDbContext _context;
        public FeePaymentRepository(ApplicationDbContext context) => _context = context;

        public async Task<List<FeePaymentResponseVM>> GetPaymentsByEnrollmentId(int enrollmentId)
        {
            return await _context.FeePayments
                .Where(f => f.EnrollmentId == enrollmentId && f.IsActive)
                .OrderByDescending(f => f.PaymentDate)
                .Select(f => new FeePaymentResponseVM
                {
                    Id = f.Id,
                    EnrollmentId = f.EnrollmentId,
                    Amount = f.Amount,
                    PaymentDate = f.PaymentDate,
                    PaymentMode = f.PaymentMode,
                    Status = f.Status,
                    TransactionId = f.TransactionId,
                    FeeMonth = f.FeeMonth,
                    Remarks = f.Remarks
                })
                .ToListAsync();
        }

        public async Task<FeePaymentResponseVM> RecordOfflinePayment(FeePaymentRequestVM request, string adminUserId)
        {
            var strategy = _context.Database.CreateExecutionStrategy();
            return await strategy.ExecuteAsync(async () =>
            {
                using var transaction = await _context.Database.BeginTransactionAsync();
                try
                {
                    var payment = new FeePayment
                    {
                        EnrollmentId = request.EnrollmentId,
                        Amount = request.Amount,
                        PaymentMode = request.PaymentMode,
                        Status = "Completed", // Offline payment is directly completed by admin
                        TransactionId = request.TransactionId,
                        FeeMonth = request.FeeMonth,
                        Remarks = request.Remarks,
                        PaymentDate = DateTime.UtcNow,
                        CreatedUserId = adminUserId,
                        CreatedDate = DateTime.UtcNow,
                        IsActive = true
                    };

                    _context.FeePayments.Add(payment);
                    await _context.SaveChangesAsync();

                    // Update Enrollment ValidUpto
                    var enrollment = await _context.Enrollments.FirstOrDefaultAsync(e => e.Id == request.EnrollmentId);
                    if (enrollment != null)
                    {
                        // If it's a monthly fee, extend by 30 days
                        if (!string.IsNullOrEmpty(request.FeeMonth))
                        {
                            if (enrollment.ValidUpto.HasValue && enrollment.ValidUpto.Value > DateTime.UtcNow)
                            {
                                enrollment.ValidUpto = enrollment.ValidUpto.Value.AddDays(30);
                            }
                            else
                            {
                                enrollment.ValidUpto = DateTime.UtcNow.AddDays(30);
                            }
                        }
                        else
                        {
                            // If it's a one-time fee, set validity far in the future
                            enrollment.ValidUpto = DateTime.UtcNow.AddYears(1);
                        }
                        
                        enrollment.PaymentStatus = "Completed";
                        enrollment.Status = "Approved"; // Auto approve on payment
                        await _context.SaveChangesAsync();
                    }

                    await transaction.CommitAsync();

                    return new FeePaymentResponseVM
                    {
                        Id = payment.Id,
                        EnrollmentId = payment.EnrollmentId,
                        Amount = payment.Amount,
                        PaymentDate = payment.PaymentDate,
                        PaymentMode = payment.PaymentMode,
                        Status = payment.Status,
                        TransactionId = payment.TransactionId,
                        FeeMonth = payment.FeeMonth,
                        Remarks = payment.Remarks
                    };
                }
                catch
                {
                    await transaction.RollbackAsync();
                    throw;
                }
            });
        }

        public async Task<FeePaymentResponseVM> InitiateOnlinePayment(FeePaymentRequestVM request)
        {
            var payment = new FeePayment
            {
                EnrollmentId = request.EnrollmentId,
                Amount = request.Amount,
                PaymentMode = "Online",
                Status = "Pending",
                FeeMonth = request.FeeMonth,
                Remarks = "Online payment initiated",
                PaymentDate = DateTime.UtcNow,
                CreatedDate = DateTime.UtcNow,
                IsActive = true
            };

            _context.FeePayments.Add(payment);
            await _context.SaveChangesAsync();

            return new FeePaymentResponseVM
            {
                Id = payment.Id,
                EnrollmentId = payment.EnrollmentId,
                Amount = payment.Amount,
                PaymentDate = payment.PaymentDate,
                PaymentMode = payment.PaymentMode,
                Status = payment.Status,
                FeeMonth = payment.FeeMonth,
                Remarks = payment.Remarks
            };
        }

        public async Task<bool> UpdatePaymentStatus(int paymentId, string status, string transactionId)
        {
            var strategy = _context.Database.CreateExecutionStrategy();
            return await strategy.ExecuteAsync(async () =>
            {
                using var transaction = await _context.Database.BeginTransactionAsync();
                try
                {
                    var payment = await _context.FeePayments.FirstOrDefaultAsync(p => p.Id == paymentId);
                    if (payment == null) return false;

                    payment.Status = status;
                    if (!string.IsNullOrEmpty(transactionId))
                    {
                        payment.TransactionId = transactionId;
                    }

                    await _context.SaveChangesAsync();

                    if (status == "Completed")
                    {
                        var enrollment = await _context.Enrollments.FirstOrDefaultAsync(e => e.Id == payment.EnrollmentId);
                        if (enrollment != null)
                        {
                            if (!string.IsNullOrEmpty(payment.FeeMonth))
                            {
                                if (enrollment.ValidUpto.HasValue && enrollment.ValidUpto.Value > DateTime.UtcNow)
                                    enrollment.ValidUpto = enrollment.ValidUpto.Value.AddDays(30);
                                else
                                    enrollment.ValidUpto = DateTime.UtcNow.AddDays(30);
                            }
                            else
                            {
                                enrollment.ValidUpto = DateTime.UtcNow.AddYears(1);
                            }

                            enrollment.PaymentStatus = "Completed";
                            enrollment.Status = "Approved";
                            await _context.SaveChangesAsync();
                        }
                    }

                    await transaction.CommitAsync();
                    return true;
                }
                catch
                {
                    await transaction.RollbackAsync();
                    throw;
                }
            });
        }
    }
}
