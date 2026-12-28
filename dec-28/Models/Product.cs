using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
namespace WebApplication6.Models
{
    public class Product
    {
        [Key]
        public int Id { get; set; }
        public string Name { get; set; } = "";
        public decimal Price { get; set; }
        [JsonIgnore]
        public List<Order> Orders { get; set; } = new List<Order>();
    }
}
