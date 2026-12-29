using Microsoft.EntityFrameworkCore;

namespace WebApI.Models
{
    public class WebApIContext : DbContext
    {
        public WebApIContext(DbContextOptions<WebApIContext> options)
            : base(options)
        {
        }

        public DbSet<Employee> Employee { get; set; }
    }
}