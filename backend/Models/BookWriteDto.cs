using System.ComponentModel.DataAnnotations;

namespace Bookstore.API.Models;

/// <summary>
/// Fields used when creating or updating a book (no BookId — server assigns on create).
/// </summary>
public class BookWriteDto
{
    [Required]
    [MaxLength(500)]
    public string Title { get; set; } = string.Empty;

    [Required]
    [MaxLength(200)]
    public string Author { get; set; } = string.Empty;

    [Required]
    [MaxLength(200)]
    public string Publisher { get; set; } = string.Empty;

    [Required]
    [MaxLength(50)]
    public string Isbn { get; set; } = string.Empty;

    [Required]
    [MaxLength(200)]
    public string Classification { get; set; } = string.Empty;

    [Required]
    [MaxLength(100)]
    public string Category { get; set; } = string.Empty;

    [Range(1, 1_000_000)]
    public int PageCount { get; set; }

    [Range(0, 1_000_000)]
    public decimal Price { get; set; }
}
