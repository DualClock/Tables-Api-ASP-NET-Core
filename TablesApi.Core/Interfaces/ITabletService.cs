using System.Collections.Generic;
using System.Threading.Tasks;
using TablesApi.Core.Models;

namespace TablesApi.Core.Interfaces
{
    public interface ITabletService
    {
        
        Task<IEnumerable<Tablets>> GetAllAsync();

        Task<Tablets?> GetByIdAsync(int id);

        Task<Tablets> CreateTabletAsync(Tablets tablet);

        
        Task<Tablets> UpdateTabletAsync(int id, Tablets tablet);

        
        Task DeleteTabletAsync(int id);

        Task<IEnumerable<Tablets>> GetInStockAsync();
        Task<Tablets> ApplyDiscountAsync(int id, decimal percent);
    }
}