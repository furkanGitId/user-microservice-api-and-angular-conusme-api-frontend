using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using UserService.Application.Interfaces;
using UserService.Domain.Entities;

namespace UserService.Application.Services
{
    public class StateService : IStateRepository
    {
        private readonly IStateRepository _stateRepository;

        public StateService(IStateRepository stateRepository)
        {
            _stateRepository = stateRepository;
        }

        public async Task<List<State>> GetStatesByCountryIdAsync(int countryId)
        {
            return await _stateRepository.GetStatesByCountryIdAsync(countryId);
        }
        
    }
}
