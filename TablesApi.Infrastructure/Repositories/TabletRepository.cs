using System.Collections.Generic;
using System.Linq;                 // 1. Нужно для LINQ
using System.Threading.Tasks;      // 2. Нужно для Task
using Microsoft.EntityFrameworkCore; // 3. ⚠️ КРИТИЧНО: Нужно для .ToListAsync()
using TablesApi.Core.Interfaces;
using TablesApi.Core.Models;
using TablesApi.Infrastructure.Data;

namespace TablesApi.Infrastructure.Repositories
{
    public class TabletRepository : ITabletRepository
    {
        private readonly AppDbContext _context;

        public TabletRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Tablets>> GetAllAsync()
        {
            return await _context.Tablets
                .Include(t => t.Brand)
                .ToListAsync();
        }

        public async Task<Tablets?> GetByIdAsync(int id)
        {
            return await _context.Tablets
                .Include(t => t.Brand)
                .FirstOrDefaultAsync(t => t.Id == id);
        }

        public async Task<Tablets> AddAsync(Tablets tablet)
        {
            await _context.Tablets.AddAsync(tablet);
            await _context.SaveChangesAsync();
            return tablet;
        }

        public void Update(Tablets tablet)
        {
            _context.Tablets.Update(tablet);
        }

        public void Delete(Tablets tablet)
        {
            _context.Tablets.Remove(tablet);
        }

        public async Task<int> SaveChangesAsync()
        {
            return await _context.SaveChangesAsync();
        }
    }
}