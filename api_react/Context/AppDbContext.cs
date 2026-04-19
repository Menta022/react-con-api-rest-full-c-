using api_react.Models;
using Microsoft.EntityFrameworkCore;

namespace api_react.Context
{
    public class AppDbContext: DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
            
        }

        public DbSet<Personas> personas { get; set; }
    }
}
