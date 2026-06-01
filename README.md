# Sequence Diagram Generator — Full Stack

```
project/
├── frontend/          # React + Vite SPA
├── backend/           # FastAPI + Worker
├── docker-compose.yml # Весь стек одной командой
├── .env.example       # Шаблон переменных окружения
└── README.md
```

## Быстрый старт

### 1. Скопировать переменные окружения

```bash
cp .env.example .env
```

Обязательно заполнить в `.env`:

```
AI_SANDBOX_API_KEY=your-api-key-here   # ключ Qwen / другого провайдера
AI_SANDBOX_URL=https://...             # base URL провайдера
AI_SANDBOX_MODEL=qwen-plus
```

### 2. Запустить весь стек

```bash
docker compose up --build
```

При первом запуске Docker скачает образы и соберёт фронт и бэк — это займёт 2–5 минут.

### 3. Открыть в браузере

| Сервис              | URL                          |
|---------------------|------------------------------|
| Приложение          | http://localhost              |
| API (FastAPI)       | http://localhost:8000         |
| API docs (Swagger)  | http://localhost:8000/docs    |
| RabbitMQ UI         | http://localhost:15672        |
| MinIO Console       | http://localhost:9001         |
| PlantUML Server     | http://localhost:8080         |

---

## Структура сервисов

```
┌────────────┐  :80   ┌──────────────┐  /api/*  ┌──────────────┐
│  Browser   │───────▶│   Frontend   │─────────▶│   Backend    │
└────────────┘        │  (Nginx SPA) │          │  (FastAPI)   │
                      └──────────────┘          └──────┬───────┘
                                                       │
                              ┌────────────────────────┼──────────────────────┐
                              ▼                        ▼                      ▼
                        ┌──────────┐           ┌────────────┐          ┌──────────┐
                        │ RabbitMQ │──────────▶│   Worker   │          │ Postgres │
                        └──────────┘           └─────┬──────┘          └──────────┘
                                                     │
                                         ┌───────────┼───────────┐
                                         ▼           ▼           ▼
                                    ┌─────────┐ ┌────────┐ ┌──────────┐
                                    │  MinIO  │ │AI API  │ │ PlantUML │
                                    │  (S3)   │ │(Qwen)  │ │ Server   │
                                    └─────────┘ └────────┘ └──────────┘
```

---

## Полезные команды

```bash
# Запустить в фоне
docker compose up -d --build

# Посмотреть логи конкретного сервиса
docker compose logs -f backend
docker compose logs -f worker
docker compose logs -f frontend

# Перезапустить только один сервис (без пересборки)
docker compose restart worker

# Пересобрать и перезапустить фронтенд
docker compose up -d --build frontend

# Остановить всё
docker compose down

# Остановить и удалить volumes (сброс БД и хранилища)
docker compose down -v

# Масштабировать воркеры
docker compose up -d --scale worker=3
```

---

## Разработка без Docker

### Frontend
```bash
cd frontend
npm install
npm run dev        # http://localhost:3000
```

### Backend
```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Инфраструктурные сервисы (Postgres, RabbitMQ, MinIO) можно поднять отдельно:
```bash
docker compose up -d postgres rabbitmq minio plantuml
```
