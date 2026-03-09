using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using UserService.Application.Services;

namespace UserService.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CountriesController : ControllerBase
    {
        private readonly CountryService _countryService;
        public CountriesController(CountryService countryService) 
        {
            _countryService = countryService;
        }

        [HttpGet]
        public async Task<IActionResult> Countries()
        {
            return Ok(await _countryService.GetAllCountriesAsync());
        }

    }
}
