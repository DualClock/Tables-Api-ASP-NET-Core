using Microsoft.AspNetCore.Mvc;
using TablesApi.Core.Models;
using TablesApi.Infrastructure.Data;

namespace TablesApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BrandsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public BrandsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public ActionResult<IEnumerable<Brands>> GetAll()
        {
            return Ok(_context.Brands.ToList());
        }

        [HttpGet("{id}")]
        public ActionResult<Brands> GetById(int id)
        {
            var brand = _context.Brands.Find(id);
            if (brand == null)
                return NotFound();
            return Ok(brand);
        }

        [HttpPost]
        public ActionResult<Brands> Create(CreateBrandRequest dto)
        {
            var brand = new Brands
            {
                Name = dto.Name,
                Country = dto.Country,
                Website = dto.Website,
                CreatedAt = DateTime.Now
            };

            _context.Brands.Add(brand);
            _context.SaveChanges();

            return CreatedAtAction(nameof(GetById), new { id = brand.Id }, brand);
        }
    }

    public class CreateBrandRequest
    {
        public string Name { get; set; }
        public string Country { get; set; }
        public string Website { get; set; }
    }
}
