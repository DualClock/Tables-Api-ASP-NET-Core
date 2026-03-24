namespace TablesApi.DTOs
{
    public class CreateTabletRequest
    {
        public string? Model { get; set; }
        public decimal Price { get; set; }
        public int BrandId { get; set; }
    }
}
