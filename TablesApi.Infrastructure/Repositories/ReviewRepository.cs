using Microsoft.EntityFrameworkCore;
using TablesApi.Core.Interfaces;
using TablesApi.Core.Models;
using TablesApi.Infrastructure.Data;

namespace TablesApi.Infrastructure.Repositories
{
    public class ReviewRepository : IReviewRepository
    {
        private readonly AppDbContext _context;

        public ReviewRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Reviews>> GetAllAsync()
        {
            return await _context.Reviews.ToListAsync();
        }

        public async Task<Reviews?> GetByIdAsync(int id)
        {
            return await _context.Reviews.FindAsync(id);
        }

        public async Task<Reviews> AddAsync(Reviews review)
        {
            await _context.Reviews.AddAsync(review);
            await _context.SaveChangesAsync();
            return review;
        }

        public void Update(Reviews review)
        {
            _context.Reviews.Update(review);
        }

        public void Delete(Reviews review)
        {
            _context.Reviews.Remove(review);
        }

        public async Task<int> SaveChangesAsync()
        {
            return await _context.SaveChangesAsync();
        }
    }
}