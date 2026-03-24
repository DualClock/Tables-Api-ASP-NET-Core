namespace TablesApi.DTOs
{
    public class UpdateTabletRequest
    {
        public int Id { get; set; }
        public string? Model { get; set; }
        public decimal Price { get; set; }
    }
}
