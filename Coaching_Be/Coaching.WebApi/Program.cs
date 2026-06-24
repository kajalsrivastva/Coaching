using Coaching.Core.Helper;
using Coaching.DataModel.Data;
using Coaching.DataModel.Model.Common;
using Coaching.Repositories.Abstract;
using Coaching.Repositories.Concrete;
using Coaching.Services.Abstract;
using Coaching.Services.Concrete;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using Serilog;
using Serilog.Sinks.MSSqlServer;
using System.Collections.ObjectModel;
using System.Data;
using System.Security.Claims;
using System.Text;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();
builder.Services.AddEndpointsApiExplorer();
//builder.Services.AddSwaggerGen();
builder.Services.AddSwaggerGen(c =>
{
    c.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        Description = "JWT Authorization header using the Bearer scheme. Example: \"Authorization: Bearer {token}\"",
        Name = "Authorization",
        In = ParameterLocation.Header,
        Type = SecuritySchemeType.ApiKey,
        Scheme = "Bearer"
    });

    c.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference
                {
                    Type = ReferenceType.SecurityScheme,
                    Id = "Bearer"
                }
            },
            new string[] {}
        }
    });
});
#region Database configuration
// Get database connection string from configuration
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
// Register ApplicationDbContext with SQL Server
builder.Services.AddDbContext<ApplicationDbContext>(opt => 
    opt.UseSqlServer(connectionString, sqlOptions => sqlOptions.EnableRetryOnFailure()));
#endregion
// Configure ASP.NET Identity (User & Role)
#region Identity
builder.Services.AddIdentity<ApplicationUser,ApplicationRole>()
    // Use Entity Framework for storing Identity data
    .AddEntityFrameworkStores<ApplicationDbContext>()
    // Add default token providers (for reset password, email confirmation, etc.)
    .AddDefaultTokenProviders();
#endregion

#region Serilog
var columnOption = new ColumnOptions();
columnOption.AdditionalColumns = new Collection<SqlColumn>
{
    new SqlColumn {DataType = SqlDbType.NVarChar , ColumnName = "Project"},
    new SqlColumn {DataType = SqlDbType.NVarChar , ColumnName = "ControllerName"},
    new SqlColumn {DataType = SqlDbType.NVarChar , ColumnName = "ActionName"},
    new SqlColumn {DataType = SqlDbType.NVarChar , ColumnName = "AspNetUserId"},
};
var logger = new LoggerConfiguration()
    .MinimumLevel.Information()
    .WriteTo.Console()
    .WriteTo.MSSqlServer(
    connectionString : connectionString,
    sinkOptions: new MSSqlServerSinkOptions
    {
        TableName = "Logs",
        AutoCreateSqlTable = true,
    }
    ).CreateLogger();
builder.Host.UseSerilog();
#endregion
#region appsetting map to the C# class
builder.Services.Configure<JWTSettings>(
   builder.Configuration.GetSection("Jwt"));
builder.Services.Configure<SmtpSettings>(
   builder.Configuration.GetSection("SmtpSettings"));
builder.Services.Configure<RazorpaySettings>(
   builder.Configuration.GetSection("Razorpay"));
#endregion
#region Jwt configuration
builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        ValidIssuer = builder.Configuration["Jwt:Issuer"],
        ValidAudience = builder.Configuration["Jwt:Audience"],
        //IssuerSigningKey = new SymmetricSecurityKey(Encoding.ASCII.GetBytes(builder.Configuration["Jwt:Key"])),
        IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(builder.Configuration["Jwt:Key"]!)),
        RoleClaimType = ClaimTypes.Role   // Maps to the role claim type used in JWT tokens
    };

    options.Events = new JwtBearerEvents
    {
        OnTokenValidated = async context =>
        {
            var userManager = context.HttpContext.RequestServices.GetRequiredService<Microsoft.AspNetCore.Identity.UserManager<Coaching.DataModel.Model.Common.ApplicationUser>>();
            var userEmail = context.Principal.FindFirst(System.Security.Claims.ClaimTypes.Email)?.Value;
            var tokenSessionId = context.Principal.FindFirst("ActiveSessionId")?.Value;

            if (!string.IsNullOrEmpty(userEmail))
            {
                var user = await userManager.FindByEmailAsync(userEmail);
                if (user != null && !string.IsNullOrEmpty(user.ActiveSessionId))
                {
                    if (user.ActiveSessionId != tokenSessionId)
                    {
                        context.Fail("Session expired. You logged in on another device.");
                    }
                }
            }
        }
    };
});
#endregion

#region DI
builder.Services.AddTransient<IAccountsServices,AccountsServices>();
builder.Services.AddTransient<IAccountsRepository,AccountsRepository>();
builder.Services.AddTransient<IUserProfileService,UserProfileService>();
builder.Services.AddTransient<IUserProfileRepository,UserProfileRepository>();
// Coaching domain services
builder.Services.AddTransient<ICourseService, CourseService>();
builder.Services.AddTransient<ICourseRepository, CourseRepository>();
builder.Services.AddTransient<IBatchService, BatchService>();
builder.Services.AddTransient<IBatchRepository, BatchRepository>();
builder.Services.AddTransient<IEnrollmentService, EnrollmentService>();
builder.Services.AddTransient<IEnrollmentRepository, EnrollmentRepository>();
builder.Services.AddTransient<ITestimonialService, TestimonialService>();
builder.Services.AddTransient<ITestimonialRepository, TestimonialRepository>();
builder.Services.AddTransient<IContactQueryService, ContactQueryService>();
builder.Services.AddTransient<IContactQueryRepository, ContactQueryRepository>();
builder.Services.AddTransient<ISiteSettingsService, SiteSettingsService>();
builder.Services.AddTransient<ISiteSettingsRepository, SiteSettingsRepository>();
builder.Services.AddTransient<IEmailService, EmailService>();
builder.Services.AddTransient<IStudyMaterialService, StudyMaterialService>();
builder.Services.AddTransient<IStudyMaterialRepository, StudyMaterialRepository>();
builder.Services.AddTransient<IAttendanceService, AttendanceService>();
builder.Services.AddTransient<IAttendanceRepository, AttendanceRepository>();
builder.Services.AddTransient<IMockTestService, MockTestService>();
builder.Services.AddTransient<IMockTestRepository, MockTestRepository>();
builder.Services.AddTransient<IPaymentService, PaymentService>();
builder.Services.AddTransient<IFeePaymentRepository, FeePaymentRepository>();
builder.Services.AddTransient<IFeePaymentService, FeePaymentService>();
#endregion

#region CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.WithOrigins(
                "http://localhost:3001",
                "http://localhost:3000"
            )
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowCredentials();
    });
});
#endregion

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseStaticFiles(new StaticFileOptions
{
    OnPrepareResponse = ctx =>
    {
        ctx.Context.Response.Headers.Append("Access-Control-Allow-Origin", "*");
    }
});
app.UseCors("AllowFrontend");

app.UseAuthentication();
app.UseAuthorization();
//seed data configuration
await SeedUsers.SeedDataAsync(app.Services);
app.MapControllers();

app.Run();
