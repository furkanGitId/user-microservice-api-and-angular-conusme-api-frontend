using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using UserService.Application.DTOs;
using UserService.Domain.Entities;

namespace UserService.Application.Interfaces
{
    public interface IUserRepository
    {
        Task<List<UserProfileDto>> GetAllAsync();
        Task<UserProfile?> GetByIdAsync(int id);
        Task AddAsync(UserProfile user);
        Task UpdateAsync(UserProfile user);
        Task DeleteAsync(int id);

        Task<bool> CountryExists(int countryId);
        Task<bool> StateExists(int stateId);

        Task<bool> HasAnyUserAsync();
    }
}
