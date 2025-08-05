using Microsoft.EntityFrameworkCore;
using pz3_2_asp.Server.Models;
using System.Collections.Generic;

public class KursantDbContext : DbContext
{
    public KursantDbContext(DbContextOptions<KursantDbContext> options) : base(options) { }
    public DbSet<Kursant> Kursants { get; set; }
}