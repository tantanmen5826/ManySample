using Microsoft.EntityFrameworkCore;
using ManySample.Areas.Board.Models;

namespace ManySample.Data
{
    public class MessageBoardContext : DbContext
    {
        public MessageBoardContext(DbContextOptions<MessageBoardContext> options)
            : base(options)
        {
        }

        public DbSet<PostViewModel> Posts { get; set; }
    }
}
