using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;
using ManySample.Data;

namespace ManySample
{
    public class MessageBoardContextFactory : IDesignTimeDbContextFactory<MessageBoardContext>
    {
        public MessageBoardContext CreateDbContext(string[] args)
        {
            var optionsBuilder = new DbContextOptionsBuilder<MessageBoardContext>();
            optionsBuilder.UseSqlServer("Data Source=(localdb)\\ProjectModels;Initial Catalog=master;Integrated Security=True;Connect Timeout=30;Encrypt=False;Trust Server Certificate=False;Application Intent=ReadWrite;Multi Subnet Failover=False");
            return new MessageBoardContext(optionsBuilder.Options);
        }
    }
}
