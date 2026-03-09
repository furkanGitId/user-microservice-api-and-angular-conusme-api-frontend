using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using UserService.Application.DTOs;
using UserService.Application.Interfaces;
using UserService.Domain.Entities;
using UserService.Infrastructure.Data;

namespace UserService.Infrastructure.Repositories
{
    public class UserRepository : IUserRepository
    {
        private readonly AppDbContext _context;

        public UserRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<UserProfileDto>> GetAllAsync()
        {
            return await (
                from u in _context.Users
                join c in _context.Countries on u.CountryId equals c.Id
                join s in _context.States on u.StateId equals s.Id
                select new UserProfileDto
                {
                    Id = u.Id,
                    Name = u.Name,
                    Gender = u.Gender,
                    CountryId= u.CountryId,
                    StateId = u.StateId,
                    CountryName = c.Name,
                    StateName = s.Name,
                    Hobbies = u.Hobbies,
                    ImagePath = u.ImagePath
                }
            ).ToListAsync();
        }

        public async Task<UserProfile?> GetByIdAsync(int id)
        {
            return await _context.Users.FindAsync(id);
        }

        public async Task AddAsync(UserProfile user)
        {
            _context.Users.Add(user);
            await _context.SaveChangesAsync();
        }

        public async Task UpdateAsync(UserProfile user)
        {
            _context.Users.Update(user);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(int id)
        {
            var user = await _context.Users.FindAsync(id);
            if (user != null)
            {
                _context.Users.Remove(user);
                await _context.SaveChangesAsync();
            }
        }

        public async Task<bool> CountryExists(int countryId)
        {
            return await _context.Countries.AnyAsync(c => c.Id == countryId);
        }

        public async Task<bool> StateExists(int stateId)
        {
            return await _context.States.AnyAsync(s => s.Id == stateId);
        }

        public async Task<bool> HasAnyUserAsync()
        {
            return await _context.Users.AnyAsync();
        }
    }
}
