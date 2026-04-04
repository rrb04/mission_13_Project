using Bookstore.API.Data;
using Bookstore.API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Bookstore.API.Controllers;

[Route("api/[controller]")]
[ApiController]
public class BooksController(BookstoreDbContext context) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetBooks(
        int pageSize = 5,
        int pageNum = 1,
        string sortBy = "title",
        string sortOrder = "asc",
        string? category = null)
    {
        if (pageSize <= 0)
        {
            pageSize = 5;
        }

        if (pageNum <= 0)
        {
            pageNum = 1;
        }

        var query = context.Books.AsQueryable();

        if (!string.IsNullOrWhiteSpace(category))
        {
            query = query.Where(b => b.Category == category);
        }

        if (sortBy.Equals("title", StringComparison.OrdinalIgnoreCase))
        {
            query = sortOrder.Equals("desc", StringComparison.OrdinalIgnoreCase)
                ? query.OrderByDescending(b => b.Title)
                : query.OrderBy(b => b.Title);
        }

        var totalNumBooks = await query.CountAsync();

        var books = await query
            .Skip((pageNum - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();

        return Ok(new
        {
            books,
            totalNumBooks
        });
    }
    [HttpGet("categories")]
    public async Task<IActionResult> GetCategories()
    {
        var categories = await context.Books
            .Select(b => b.Category)
            .Distinct()
            .OrderBy(c => c)
            .ToListAsync();
        return Ok(categories);
    }

    /// <summary>Single book by id (used after create and for admin).</summary>
    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetBookById(int id)
    {
        var book = await context.Books.FindAsync(id);
        return book == null ? NotFound() : Ok(book);
    }

    [HttpPost]
    public async Task<IActionResult> CreateBook([FromBody] BookWriteDto dto)
    {
        if (!ModelState.IsValid)
        {
            return ValidationProblem(ModelState);
        }

        var book = MapToBook(dto);
        context.Books.Add(book);
        await context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetBookById), new { id = book.BookId }, book);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> UpdateBook(int id, [FromBody] BookWriteDto dto)
    {
        if (!ModelState.IsValid)
        {
            return ValidationProblem(ModelState);
        }

        var book = await context.Books.FindAsync(id);
        if (book == null)
        {
            return NotFound();
        }

        ApplyDto(book, dto);
        await context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> DeleteBook(int id)
    {
        var book = await context.Books.FindAsync(id);
        if (book == null)
        {
            return NotFound();
        }

        context.Books.Remove(book);
        await context.SaveChangesAsync();
        return NoContent();
    }

    private static Book MapToBook(BookWriteDto dto) => new()
    {
        Title = dto.Title.Trim(),
        Author = dto.Author.Trim(),
        Publisher = dto.Publisher.Trim(),
        Isbn = dto.Isbn.Trim(),
        Classification = dto.Classification.Trim(),
        Category = dto.Category.Trim(),
        PageCount = dto.PageCount,
        Price = dto.Price,
    };

    private static void ApplyDto(Book book, BookWriteDto dto)
    {
        book.Title = dto.Title.Trim();
        book.Author = dto.Author.Trim();
        book.Publisher = dto.Publisher.Trim();
        book.Isbn = dto.Isbn.Trim();
        book.Classification = dto.Classification.Trim();
        book.Category = dto.Category.Trim();
        book.PageCount = dto.PageCount;
        book.Price = dto.Price;
    }
}