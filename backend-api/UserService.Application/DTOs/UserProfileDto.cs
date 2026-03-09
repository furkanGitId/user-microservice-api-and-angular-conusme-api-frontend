using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace UserService.Application.DTOs
{
    public class UserProfileDto
    {
        [Required]
        public int Id { get; set; }
        [Required]
        public string? Name { get; set; }
        [Required]
        public string? Gender { get; set; }
        public int CountryId { get; set; }      
        public int StateId { get; set; }    

        [Required]
        public string? CountryName { get; set; }
        [Required]
        public string? StateName { get; set; }
        [Required]
        public string? Hobbies { get; set; }
        [Required]
        public string? ImagePath { get; set; }
    }
}
