using Microsoft.EntityFrameworkCore;
using TablesApi.Core.Interfaces;
using TablesApi.Core.Models;
using TablesApi.Infrastructure.Data;

namespace TablesApi.Infrastructure.Repositories
{
    public class BrandRepository : IBrandRepository
    {
        private readonly AppDbContext _context;

        public BrandRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Brands>> GetAllAsync()
        {
            return await _context.Brands.ToListAsync();
        }

        public async Task<Brands?> GetByIdAsync(int id)
        {
            return await _context.Brands.FindAsync(id);
        }

        public async Task<Brands> AddAsync(Brands brand)
        {
            await _context.Brands.AddAsync(brand);
            await _context.SaveChangesAsync();
            return brand;
        }

        public void Update(Brands brand)
        {
            _context.Brands.Update(brand);
        }

        public void Delete(Brands brand)
        {
            _context.Brands.Remove(brand);
        }

        public async Task<int> SaveChangesAsync()
        {
            return await _context.SaveChangesAsync();
        }
    }
}