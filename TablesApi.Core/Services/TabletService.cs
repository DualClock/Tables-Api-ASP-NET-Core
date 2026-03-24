using System;
using System.Collections.Generic;
using System.Linq;              
using System.Threading.Tasks;
using TablesApi.Core.Interfaces;
using TablesApi.Core.Models;
using TablesApi.Core.Exceptions; 

namespace TablesApi.Core.Services
{
    
    public class TabletService : ITabletService
    {
        private readonly ITabletRepository _repo;

        public TabletService(ITabletRepository repo)
        {
            _repo = repo;
        }

        public async Task<IEnumerable<Tablets>> GetAllAsync()
        {
            return await _repo.GetAllAsync();
        }

        public async Task<Tablets?> GetByIdAsync(int id)
        {
            return await _repo.GetByIdAsync(id);
        }

        public async Task<Tablets> CreateTabletAsync(Tablets tablet)
        {
            if (tablet.Price < 0)
                throw new ArgumentException("Цена не может быть отрицательной");

            if (string.IsNullOrWhiteSpace(tablet.Model))
                throw new ArgumentException("Модель обязательна");

            if (tablet.CreatedAt > DateTime.Now)
                throw new ArgumentException("Дата создания не может быть в будущем");

            return await _repo.AddAsync(tablet);
        }

        public async Task<Tablets> UpdateTabletAsync(int id, Tablets tablet)
        {
            var existing = await _repo.GetByIdAsync(id);
            if (existing == null)
                throw new NotFoundException($"Планшет с ID {id} не найден");

           
            existing.Model = tablet.Model;
            existing.Price = tablet.Price;
            existing.Description = tablet.Description;
            existing.RAM = tablet.RAM;
            existing.Storage = tablet.Storage;
            existing.BrandId = tablet.BrandId;
            existing.UpdatedAt = DateTime.Now; 

            _repo.Update(existing);
            await _repo.SaveChangesAsync();
            return existing;
        }

        public async Task DeleteTabletAsync(int id)
        {
            var tablet = await _repo.GetByIdAsync(id);
            if (tablet == null)
                throw new NotFoundException($"Планшет с ID {id} не найден");

            _repo.Delete(tablet);
            await _repo.SaveChangesAsync();
        }

        public async Task<IEnumerable<Tablets>> GetInStockAsync()
        {
            var all = await _repo.GetAllAsync();
            return all.Where(t => t.InStock);
        }

        public async Task<Tablets> ApplyDiscountAsync(int id, decimal percent)
        {
            var tablet = await _repo.GetByIdAsync(id);
            if (tablet == null)
                throw new NotFoundException($"Планшет с ID {id} не найден");

            if (percent < 0 || percent > 50)
                throw new ArgumentException("Скидка должна быть от 0 до 50%");

            tablet.Price = tablet.Price * (1 - percent / 100);
            _repo.Update(tablet);
            await _repo.SaveChangesAsync();
            return tablet;
        }
    }
}