using Microsoft.EntityFrameworkCore;
using WebApplication6.Models;
public class WebApplication6Context(DbContextOptions<WebApplication6Context> options) : DbContext(options)
{
    public DbSet<Product> Product { get; set; } = default!;
    public DbSet<Order> Order { get; set; }
}
