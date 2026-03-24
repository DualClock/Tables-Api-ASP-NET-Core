using Microsoft.EntityFrameworkCore; // ✅ Обязательно!
using TablesApi.Core.Models;

namespace TablesApi.Infrastructure.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Tablets> Tablets { get; set; }
        public DbSet<Brands> Brands { get; set; }
        public DbSet<Reviews> Reviews { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Tablets>(entity =>
            {
                entity.HasKey(t => t.Id);
                entity.Property(t => t.Model).IsRequired().HasMaxLength(150);
                entity.Property(t => t.Price).HasPrecision(10, 2);
                entity.Property(t => t.ScreenSize).HasPrecision(3, 1);
            });

            
        }
    }
}