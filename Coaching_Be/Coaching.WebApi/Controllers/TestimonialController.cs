using System;
using System.Threading.Tasks;
using Coaching.Core.Helper;
using Coaching.Core.Serilog;
using Coaching.DataModel.Model;
using Coaching.DataModel.Model.Common;
using Coaching.Services.Abstract;
using Coaching.ViewModel;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace Coaching.WebApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TestimonialController : ControllerBase
    {
        private readonly ITestimonialService _testimonialService;
        private readonly UserManager<ApplicationUser> _userManager;

        public TestimonialController(ITestimonialService testimonialService, UserManager<ApplicationUser> userManager)
        {
            _testimonialService = testimonialService;
            _userManager = userManager;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            try
            {
                var res = new TestimonialListResponse
                {
                    ResponseData = await _testimonialService.GetAllTestimonials(),
                    ResponseCode = ResponseCodes.Success,
                    ResponseMessage = SystemMessages.RecordsReturnedSuccessfully
                };
                return Ok(res);
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Testimonial, SerilogKeywordAction.GetAll, null, ex);
                return StatusCode(500);
            }
        }

        [HttpGet("featured")]
        public async Task<IActionResult> GetFeatured()
        {
            try
            {
                var res = new TestimonialListResponse
                {
                    ResponseData = await _testimonialService.GetFeaturedTestimonials(),
                    ResponseCode = ResponseCodes.Success,
                    ResponseMessage = SystemMessages.RecordsReturnedSuccessfully
                };
                return Ok(res);
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Testimonial, SerilogKeywordAction.GetAll, null, ex);
                return StatusCode(500);
            }
        }

        [HttpPost, Authorize(Roles = "Admin")]
        public async Task<IActionResult> Create([FromForm] TestimonialRequestVM request)
        {
            try
            {
                var userId = _userManager.GetUserId(User);
                await _testimonialService.CreateTestimonial(request, userId);
                return Ok(new BaseResponse
                {
                    ResponseCode = ResponseCodes.Success,
                    ResponseMessage = SystemMessages.TestimonialCreatedSuccessfully
                });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Testimonial, SerilogKeywordAction.Create, null, ex);
                return StatusCode(500);
            }
        }

        [HttpPut("{id}"), Authorize(Roles = "Admin")]
        public async Task<IActionResult> Update(int id, [FromForm] TestimonialRequestVM request)
        {
            try
            {
                var userId = _userManager.GetUserId(User);
                var updated = await _testimonialService.UpdateTestimonial(id, request, userId);
                return Ok(new BaseResponse
                {
                    ResponseCode = updated ? ResponseCodes.Success : ResponseCodes.NotFound,
                    ResponseMessage = updated ? SystemMessages.TestimonialUpdatedSuccessfully : SystemMessages.TestimonialNotFound
                });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Testimonial, SerilogKeywordAction.Update, null, ex);
                return StatusCode(500);
            }
        }

        [HttpDelete("{id}"), Authorize(Roles = "Admin")]
        public async Task<IActionResult> Delete(int id)
        {
            try
            {
                var deleted = await _testimonialService.DeleteTestimonial(id);
                return Ok(new BaseResponse
                {
                    ResponseCode = deleted ? ResponseCodes.Success : ResponseCodes.NotFound,
                    ResponseMessage = deleted ? "Deleted successfully." : SystemMessages.TestimonialNotFound
                });
            }
            catch (Exception ex)
            {
                Logs.LogError(SerilogKeywordProject.Coaching, SerilogKeywordController.Testimonial, SerilogKeywordAction.Delete, null, ex);
                return StatusCode(500);
            }
        }
    }
}
