# 📊 Tables API — ASP.NET Core Web API

[![.NET](https://img.shields.io/badge/.NET-10.0-512BD4?style=for-the-badge&logo=.net&logoColor=white)](https://dotnet.microsoft.com/)
[![ASP.NET Core](https://img.shields.io/badge/ASP.NET%20Core-Web%20API-512BD4?style=for-the-badge&logo=asp.net&logoColor=white)](https://learn.microsoft.com/aspnet/core/)
[![Entity Framework](https://img.shields.io/badge/Entity%20Framework%20Core-10.0-512BD4?style=for-the-badge&logo=entity-framework&logoColor=white)](https://learn.microsoft.com/ef/core/)
[![SQL Server](https://img.shields.io/badge/SQL%20Server-Database-CC2927?style=for-the-badge&logo=microsoft-sql-server&logoColor=white)](https://www.microsoft.com/sql-server/)

> **Мощный и современный REST API для управления каталогом планшетов**, построенный на **ASP.NET Core 10** с чистой архитектурой и лучшими практиками разработки.

---

## 🎯 О проекте

**Tables API** — это backend-приложение на **ASP.NET Core Web API**, предоставляющее RESTful endpoints для управления каталогом планшетов, брендов и отзывов. Проект демонстрирует профессиональную архитектуру с разделением на слои, внедрением зависимостей и использованием Entity Framework Core.

### ✨ Ключевые особенности

- 🏗️ **Чистая архитектура** с разделением на слои (Core, Infrastructure, API)
- 💉 **Dependency Injection** для гибкости и тестируемости
- 🗄️ **Entity Framework Core 10** для работы с данными
- 📝 **Swagger/OpenAPI** документация из коробки
- 🔒 **CORS** поддержка для фронтенд-приложений
- 🎨 **DTO** для правильного маппинга данных
- ⚡ **Async/await** паттерны для высокой производительности

---

## 🏛️ Архитектура проекта

```
TablesApi/
├── TablesApi/                  # 🌐 Web API слой (Presentation Layer)
│   ├── Controllers/            # REST контроллеры
│   ├── DTOs/                   # Data Transfer Objects
│   ├── Program.cs              # Точка входа и конфигурация
│   └── appsettings.json        # Конфигурация приложения
│
├── TablesApi.Core/             # 💎 Ядро приложения (Domain Layer)
│   ├── Models/                 # Доменные модели
│   ├── Interfaces/             # Контракты для сервисов и репозиториев
│   └── Services/               # Бизнес-логика
│
└── TablesApi.Infrastructure/   # ⚙️ Инфраструктурный слой
    ├── Data/                   # DbContext и конфигурация БД
    └── Repositories/           # Реализация репозиториев
```

### 📦 Структура слоев

| Слой | Проект | Ответственность |
|------|--------|-----------------|
| **Presentation** | `TablesApi` | REST API контроллеры, DTOs, Swagger, CORS |
| **Domain/Core** | `TablesApi.Core` | Бизнес-модели, интерфейсы, сервисы |
| **Infrastructure** | `TablesApi.Infrastructure` | Работа с БД, репозитории, EF Core |

---

## 🚀 Технологический стек

### Backend
- **[ASP.NET Core 10](https://dotnet.microsoft.com/apps/aspnet)** — современный кроссплатформенный фреймворк
- **[Entity Framework Core 10](https://learn.microsoft.com/ef/core/)** — ORM для работы с данными
- **[SQL Server](https://www.microsoft.com/sql-server/)** — реляционная база данных
- **[Swagger/OpenAPI](https://swagger.io/)** — интерактивная API документация

### Архитектурные паттерны
- **Repository Pattern** — абстракция доступа к данным
- **Service Layer** — инкапсуляция бизнес-логики
- **Dependency Injection** — внедрение зависимостей через встроенный IoC контейнер
- **DTO Pattern** — разделение доменных моделей и API контрактов

---

## 📋 API Endpoints

### 📱 Tablets API

| Метод | Endpoint | Описание |
|-------|----------|----------|
| `GET` | `/api/tablets` | Получить все планшеты |
| `GET` | `/api/tablets/{id}` | Получить планшет по ID |
| `POST` | `/api/tablets` | Создать новый планшет |
| `PUT` | `/api/tablets/{id}` | Обновить планшет |
| `DELETE` | `/api/tablets/{id}` | Удалить планшет |

### 🏷️ Brands API

| Метод | Endpoint | Описание |
|-------|----------|----------|
| `GET` | `/api/brands` | Получить все бренды |
| `GET` | `/api/brands/{id}` | Получить бренд по ID |

### 💬 Reviews API

| Метод | Endpoint | Описание |
|-------|----------|----------|
| `GET` | `/api/reviews` | Получить все отзывы |
| `POST` | `/api/reviews` | Добавить отзыв |

---

## 🛠️ Установка и запуск

### Требования
- [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0)
- [SQL Server](https://www.microsoft.com/sql-server/sql-server-downloads) (LocalDB или полный)
- [Visual Studio 2022](https://visualstudio.microsoft.com/) или [VS Code](https://code.visualstudio.com/)

### 1. Клонирование репозитория
```bash
git clone https://github.com/DualClock/Tables-Api-ASP-NET-Core.git
cd Tables-Api-ASP-NET-Core
```

### 2. Настройка базы данных

Откройте `appsettings.json` и настройте строку подключения:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=TablesApi;Trusted_Connection=True;"
  }
}
```

### 3. Применение миграций
```bash
dotnet ef database update --project TablesApi.Infrastructure --startup-project TablesApi
```

### 4. Запуск приложения
```bash
dotnet run --project TablesApi
```

### 5. Доступ к Swagger UI
Откройте браузер и перейдите по адресу:
```
https://localhost:5001/swagger
```

---

## 🔧 Конфигурация

### appsettings.json
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=YOUR_SERVER;Database=TablesApi;Trusted_Connection=True;TrustServerCertificate=True;"
  },
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  "AllowedHosts": "*"
}
```

### CORS настройка
В `Program.cs` настроена CORS политика для фронтенда:
```csharp
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.WithOrigins("http://localhost:5173", "http://localhost:3000")
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials();
    });
});
```

---

## 📁 Основные компоненты

### Модели данных (Core/Models)

#### Tablets
```csharp
public class Tablets
{
    public int Id { get; set; }
    public string Model { get; set; }
    public decimal Price { get; set; }
    public int BrandId { get; set; }
    public Brand Brand { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
}
```

### Интерфейсы (Core/Interfaces)
- `ITabletRepository` — репозиторий для планшетов
- `IBrandRepository` — репозиторий для брендов
- `IReviewRepository` — репозиторий для отзывов
- `ITabletService` — сервис для бизнес-логики планшетов

### Контроллеры (API/Controllers)
- `TabletsController` — CRUD операции для планшетов
- `BrandsController` — управление брендами
- `ReviewsController` — управление отзывами

---

## 🧪 Тестирование API

### Пример запроса

**GET** `/api/tablets`
```bash
curl -X GET https://localhost:5001/api/tablets
```

**POST** `/api/tablets`
```bash
curl -X POST https://localhost:5001/api/tablets \
  -H "Content-Type: application/json" \
  -d '{"model":"iPad Pro","price":999.99,"brandId":1}'
```

---

## 🎨 Frontend

Фронтенд-приложение расположено в директории `tables-frontend/` и создано с помощью **Vite + React**. Оно предоставляет современный интерфейс для взаимодействия с API.

> ⚠️ **Примечание:** Frontend создан с помощью ИИ и служит демонстрационной оболочкой для API. Основная ценность проекта — в backend-архитектуре на ASP.NET Core.

### Запуск фронтенда
```bash
cd tables-frontend
npm install
npm run dev
```

---

## 📝 Лицензия

Этот проект распространяется под лицензией **MIT**.

---

## 👨‍💻 Автор

**DualClock**

[![GitHub](https://img.shields.io/badge/GitHub-DualClock-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/DualClock)

---

## 🤝 Вклад в проект

Pull Request'ы приветствуются! Для серьезных изменений, пожалуйста, сначала откройте Issue для обсуждения.

---

<div align="center">

**Made with ❤️ using ASP.NET Core**

[⬆️ Вернуться к началу](#-tables-api--aspnet-core-web-api)

</div>
