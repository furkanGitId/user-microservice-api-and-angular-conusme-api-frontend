# CleanMicroservices

This repository contains the **backend API** for a user microservice project. It follows a clean architecture pattern divided into multiple projects:

- `UserService.API` – ASP.NET Core Web API project exposing endpoints for user, country, and state management.
- `UserService.Application` – Business logic and DTOs, plus interfaces for repositories and services.
- `UserService.Domain` – Core domain entities such as `UserProfile`, `Country`, and `State`.
- `UserService.Infrastructure` – Entity Framework Core data access layer with `AppDbContext`, repositories, and migrations.

## Getting Started

1. **Prerequisites**
   - [.NET SDK 8](https://dotnet.microsoft.com/) (or the version specified in the `.slnx`).
   - A SQL Server instance (localdb for development or full SQL Server / Azure SQL).  
   - Optional: [Postman](https://www.postman.com/) or VSCode REST Client for testing endpoints.
2. **Configuration**
   - In `UserService.API/appsettings.json`, set the `DefaultConnection` string to point at your database. Use `appsettings.Development.json` for local settings.
   - Example connection string:
     ```json
     "ConnectionStrings": {
       "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=CleanMicro;Trusted_Connection=True;MultipleActiveResultSets=true"
     }
     ```
3. **Apply Database Migrations**
   ```powershell
   cd backend-api/UserService.Infrastructure
   dotnet ef database update
   ```
   - To create a new migration use `dotnet ef migrations add YourNameMigration`.
4. **Run the API**
   ```powershell
   cd backend-api/UserService.API
   dotnet run
   ```
   - The service listens by default on `https://localhost:5001` (check `launchSettings.json`).

### Useful Commands

```powershell
# restore all projects
dotnet restore

# run specific project
dotnet run --project UserService.API/UserService.API.csproj

# execute tests (if added in future)
dotnet test
```

## Structure Overview

The solution is organized according to a **clean/hexagonal architecture**:

```
UserService.API        <- Presentation (HTTP controllers)
├─ Controllers

UserService.Application <- Business logic, DTOs, service interfaces
├─ Services
├─ DTOs
├─ Interfaces

UserService.Domain      <- Core domain model
├─ Entities

UserService.Infrastructure <- Data access with EF Core
├─ Data (AppDbContext)
├─ Repositories
├─ Migrations
```

- **API** project depends on Application interfaces and uses AutoMapper to map between DTOs and Entities.
- **Application** contains the use-case logic and abstractions.
- **Domain** has plain C# entity classes with no external dependencies.
- **Infrastructure** implements repository interfaces and configures EF Core.

All data access is performed through repository interfaces; controllers never reference the DbContext directly.

## API Endpoints (examples)

Use the `UserService.API.http` file or Postman to try these:

- `GET /api/countries` – list all countries.
- `GET /api/states` – list all states (optionally filter by countryId).
- `POST /api/users` – create a new user profile. Sample body:
  ```json
  {
    "firstName": "Jane",
    "lastName": "Doe",
    "email": "jane@example.com",
    "countryId": 1,
    "stateId": 5
  }
  ```
- `GET /api/users/{id}` – retrieve a user profile by ID.

## Notes and Tips

- Endpoints are decorated with `[ApiController]` and use model validation. Bad requests return `400` with validation details.
- HTTP client file (`.http`) lives in the API project root for quick manual testing.
- Visual Studio/VSCode users can debug by setting breakpoints in controllers or services; launch profile is defined in `Properties/launchSettings.json`.
- Bin/obj folders are excluded from source control; update `.gitignore` if necessary.
- CORS is enabled in `Program.cs` to allow the Angular app to communicate; modify policies when deploying to production.

---

The backend is designed to serve a front-end Angular application located in the sibling `user-registration` folder.
---

The backend is designed to serve a front-end Angular application located in the sibling `user-registration` folder.