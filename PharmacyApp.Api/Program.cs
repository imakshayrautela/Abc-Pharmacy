using PharmacyApp.Api.Models;
using PharmacyApp.Api.Services;

var builder = WebApplication.CreateBuilder(args);

// --- Services ---
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// JSON file stores, one file per entity, kept under the app's content root /Data folder.
var dataDir = Path.Combine(builder.Environment.ContentRootPath, "Data");
builder.Services.AddSingleton(new JsonStore<Medicine>(Path.Combine(dataDir, "medicines.json")));
builder.Services.AddSingleton(new JsonStore<Sale>(Path.Combine(dataDir, "sales.json")));

builder.Services.AddScoped<IMedicineService, MedicineService>();
builder.Services.AddScoped<ISaleService, SaleService>();

// Allow the Vite dev server to call the API during development.
const string DevCors = "DevCors";
builder.Services.AddCors(options =>
{
    options.AddPolicy(DevCors, policy =>
        policy.WithOrigins("http://localhost:5173", "http://127.0.0.1:5173")
              .AllowAnyHeader()
              .AllowAnyMethod());
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
    app.UseCors(DevCors);
}

// Serve the built React app from wwwroot (production-style single-process run).
app.UseDefaultFiles();
app.UseStaticFiles();

app.MapControllers();

// SPA fallback: any non-API route returns index.html so client-side routing works.
app.MapFallbackToFile("index.html");

app.Run();
