using Microsoft.EntityFrameworkCore;
using Pomelo.EntityFrameworkCore.MySql.Infrastructure;

var builder = WebApplication.CreateBuilder(args);

// Додаємо сервіс контролерів з підтримкою Views (якщо будуть використовуватись)
builder.Services.AddControllersWithViews();


builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.Encoder = System.Text.Encodings.Web.JavaScriptEncoder.UnsafeRelaxedJsonEscaping;
    });


// Додаємо контекст бази даних з налаштуваннями MySQL
builder.Services.AddDbContext<KursantDbContext>(options =>
    options.UseMySql(
        builder.Configuration.GetConnectionString("DefaultConnection"),
        new MySqlServerVersion(new Version(8, 0, 28))
    )
);

var app = builder.Build();

// Статичні файли (для React-frontend)
app.UseStaticFiles();

app.UseRouting();

app.UseCors("AllowAll");


// Маршрутизація API контролерів
app.MapControllerRoute(
    name: "default",
    pattern: "{controller}/{action=Index}/{id?}"
);

// Якщо маршрут не співпадає, віддаємо index.html (React SPA)
app.MapFallbackToFile("index.html");

app.Run();
