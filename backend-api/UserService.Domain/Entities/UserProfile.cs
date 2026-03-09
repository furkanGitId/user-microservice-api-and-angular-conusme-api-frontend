using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace UserService.Domain.Entities
{
    public class UserProfile
    {
        [Key]
        public int Id { get; set; }
        public string? Name { get; set; }
        public string? Gender { get; set; }
        public int CountryId { get; set; }
        public int StateId { get; set; }
        public string? Hobbies { get; set; }
        public string? ImagePath { get; set; }

    }
}
