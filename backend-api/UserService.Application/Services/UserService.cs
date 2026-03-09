using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Hosting;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.IO;
using UserService.Application.Interfaces;
using UserService.Domain.Entities;
using UserService.Application.DTOs;

namespace UserService.Application.Services
{
    public class UserService
    {
        private readonly IUserRepository _repo;
        private readonly IWebHostEnvironment _env;

        public UserService(IUserRepository repo, IWebHostEnvironment env)
        {
            _repo = repo;
            _env = env;
        }

        public async Task<List<UserProfileDto>> GetAllAsync()
        {
            return await _repo.GetAllAsync();
        }

        public async Task<UserProfile> GetAsync(int id)
        {
            return await _repo.GetByIdAsync(id);
        }

        public async Task CreateAsync(CreateUserProfileDto user, IFormFile? image)
        {
            if (!await _repo.CountryExists(user.CountryId))
                throw new Exception("Invalid CountryId");

            if (!await _repo.StateExists(user.StateId))
                throw new Exception("Invalid StateId");

            if (image != null && image.Length > 0)
            {
                user.ImagePath = await SaveImageAsync(image);
            }
            else
            {
                user.ImagePath = "/images/default.png";
            }

            var entity = new UserProfile
            {
                Name = user.Name,
                Gender = user.Gender,
                CountryId = user.CountryId,
                StateId = user.StateId,
                Hobbies = user.Hobbies,
                ImagePath = user.ImagePath
            };

            await _repo.AddAsync(entity);
        }

        public async Task UpdateAsync(int id, CreateUserProfileDto user, IFormFile? image)
        {
            if (!await _repo.CountryExists(user.CountryId))
                throw new Exception("Invalid CountryId");

            if (!await _repo.StateExists(user.StateId))
                throw new Exception("Invalid StateId");

            var existingUser = await _repo.GetByIdAsync(id);

            if (existingUser == null)
                throw new Exception("User not found");

            existingUser.Name = user.Name;
            existingUser.Gender = user.Gender;
            existingUser.CountryId = user.CountryId;
            existingUser.StateId = user.StateId;
            existingUser.Hobbies = user.Hobbies;

            if (image != null && image.Length > 0)
            {
                if (!string.Equals(existingUser.ImagePath, "/images/default.png", StringComparison.OrdinalIgnoreCase))
                {
                    DeleteImage(existingUser.ImagePath);
                }

                existingUser.ImagePath = await SaveImageAsync(image);
            }

            await _repo.UpdateAsync(existingUser);
        }

        private void DeleteImage(string? imagePath)
        {
            if (string.IsNullOrEmpty(imagePath))
                return;

            if (imagePath.Contains("default.png"))
                return;

            var fullPath = Path.Combine(_env.WebRootPath, imagePath.TrimStart('/'));

            if (File.Exists(fullPath))
                File.Delete(fullPath);
        }

        public async Task DeleteAsync(int id)
        {
            await _repo.DeleteAsync(id);

            await CleanupImagesIfNoUsersAsync(); 
        }

        public async Task<string?> SaveImageAsync(IFormFile file)
        {
            if (file == null || file.Length == 0)
                return null;

            var uploadsFolder = Path.Combine(_env.WebRootPath, "images");

            if (!Directory.Exists(uploadsFolder))
                Directory.CreateDirectory(uploadsFolder);

            var fileName = Guid.NewGuid() + Path.GetExtension(file.FileName);
            var filePath = Path.Combine(uploadsFolder, fileName);

            using var stream = new FileStream(filePath, FileMode.Create);
            await file.CopyToAsync(stream);

            return "/images/" + fileName;
        }

        private async Task CleanupImagesIfNoUsersAsync()
        {
            if (await _repo.HasAnyUserAsync())
                return;

            var imagesFolder = Path.Combine(_env.WebRootPath, "images");

            if (!Directory.Exists(imagesFolder))
                return;

            var files = Directory.GetFiles(imagesFolder);

            foreach (var file in files)
            {
                var fileName = Path.GetFileName(file);

                if (!fileName.Equals("default.png", StringComparison.OrdinalIgnoreCase))
                {
                    File.Delete(file);
                }
            }
        }

    }
}
