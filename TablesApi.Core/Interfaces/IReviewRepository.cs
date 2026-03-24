using System;
using System.Collections.Generic;
using System.Text;
using TablesApi.Core.Models;

namespace TablesApi.Core.Interfaces
{
    public interface IReviewRepository
    {
        Task<IEnumerable<Reviews>> GetAllAsync();

        
        Task<Reviews?> GetByIdAsync(int id);

        
        Task<Reviews> AddAsync(Reviews reviews);

        
        void Update(Reviews reviews);

        
        void Delete(Reviews reviews);

        
        Task<int> SaveChangesAsync();
    }
}
