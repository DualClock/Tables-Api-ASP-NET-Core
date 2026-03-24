using Microsoft.AspNetCore.Mvc;

using TablesApi.Core.Interfaces;
using TablesApi.Core.Models;
using TablesApi.DTOs;

namespace TablesApi.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TabletsController : ControllerBase  
    {
        private readonly ITabletService _tabletService;

        public TabletsController(ITabletService tabletService)
        {
            _tabletService = tabletService;
        }

        
        [HttpGet]
        public async Task<ActionResult<IEnumerable<TabletResponse>>> GetAll()
        {
            var tablets = await _tabletService.GetAllAsync();
            var response = tablets.Select(t => new TabletResponse
            {
                Id = t.Id,
                Model = t.Model ?? "Неизвестно",
                Price = t.Price,
                BrandName = t.Brand?.Name ?? "Неизвестно"
            });
            return Ok(response);
        }


        [HttpGet("{id}")]
        public async Task<ActionResult<TabletResponse>> GetById(int id)
        {
            var tablet = await _tabletService.GetByIdAsync(id);
            if (tablet == null)
                return NotFound();

            var response = new TabletResponse
            {
                Id = tablet.Id,
                Model = tablet.Model ?? "Неизвестно",
                Price = tablet.Price,
                BrandName = tablet.Brand?.Name ?? "Неизвестно"
            };
            return Ok(response);
        }


        [HttpPost]
        public async Task<ActionResult<TabletResponse>> Create(CreateTabletRequest dto)
        {

            var tablet = new Tablets
            {
                Model = dto.Model ?? "Unknown",
                Price = dto.Price,
                BrandId = dto.BrandId,
                CreatedAt = DateTime.Now,
                UpdatedAt = DateTime.Now
            };


            var createdTablet = await _tabletService.CreateTabletAsync(tablet);


            var response = new TabletResponse
            {
                Id = createdTablet.Id,
                Model = createdTablet.Model ?? "Неизвестно",
                Price = createdTablet.Price,
                BrandName = "TODO: Получить из бренда"
            };

            return CreatedAtAction(nameof(GetById), new { id = createdTablet.Id }, response);
        }
    }
}