using System;
using System.Collections.Generic;
using System.Text;
using TablesApi.Core.Models;

namespace TablesApi.Core.Interfaces
{
    public interface IBrandRepository
    {
        Task<IEnumerable<Brands>> GetAllAsync();


        Task<Brands?> GetByIdAsync(int id);


        Task<Brands> AddAsync(Brands brands);


        void Update(Brands brands);


        void Delete(Brands brands);


        Task<int> SaveChangesAsync();
    }
}
