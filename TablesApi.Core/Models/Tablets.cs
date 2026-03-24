using TablesApi.Core.Models;

public class Tablets
{
    public int Id { get; set; }
    public int BrandId { get; set; }
    public string? Model { get; set; }
    public string? Description { get; set; }

    // ✅ БЫЛО: public double ScreenSize { get; set; }
    public decimal ScreenSize { get; set; }

    public string? Resolution { get; set; }
    public int RAM { get; set; }
    public int Storage { get; set; }

    // ✅ БЫЛО: public double Price { get; set; }
    public decimal Price { get; set; }

    public bool InStock { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
    
    // Навигационное свойство для бренда
    public Brands? Brand { get; set; }
}