using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using UserService.Application.Services;

namespace UserService.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StatesController : ControllerBase
    {
        private readonly StateService _stateService;
        public StatesController(StateService stateService)
        {
            _stateService = stateService;
        }

        [HttpGet("{countryId}")]
        public async Task<IActionResult> GetStatesByCountry(int countryId)
        {
            var states = await _stateService.GetStatesByCountryIdAsync(countryId);
            return Ok(states);
        }
    }
}
