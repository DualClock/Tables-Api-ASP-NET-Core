namespace TablesApi.DTOs
{
    public class TabletResponse
    {
        public int Id { get; set; }
        public string? Model { get; set; }
        public decimal Price { get; set; }
        public string? BrandName { get; set; }
        public bool InStock => Price > 0;
    }
}
