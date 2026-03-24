using System.Collections.Generic;
using System.Threading.Tasks;
using TablesApi.Core.Models;

namespace TablesApi.Core.Interfaces
{
    public interface ITabletRepository
    {
        Task<IEnumerable<Tablets>> GetAllAsync();

        
        Task<Tablets?> GetByIdAsync(int id);

        Task<Tablets> AddAsync(Tablets tablet);
        void Update(Tablets tablet);
        void Delete(Tablets tablet);
        Task<int> SaveChangesAsync();
    }
}