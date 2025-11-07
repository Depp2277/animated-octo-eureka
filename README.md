# Система управления торговыми контрактами

Полнофункциональная система для учета и отслеживания выполнения торговых контрактов с клиентами.

## Возможности

### Основной функционал:
- **Управление клиентами** - хранение контактной информации клиентов
- **Торговые контракты** - создание, редактирование и отслеживание контрактов
- **Учет товаров** - добавление товаров в контракты с ценами и количеством
- **Отгрузки** - управление отгрузками (полными и частичными) из разных мест
- **Инвойсы** - создание и отслеживание статусов инвойсов:
  - Выпущен
  - Отправлен клиенту
  - Срок оплаты
  - Оплачен
- **Документы** - загрузка и хранение PDF файлов:
  - Контракты
  - Коносаменты
  - Сертификаты
  - Другие документы

## Технологический стек

### Backend:
- Node.js + Express
- TypeScript
- PostgreSQL (база данных)
- Prisma ORM
- Multer (загрузка файлов)

### Frontend:
- React 18
- TypeScript
- Material-UI (компоненты интерфейса)
- React Router (навигация)
- Axios (HTTP клиент)
- Vite (сборщик)

### DevOps:
- Docker & Docker Compose
- Nginx (веб-сервер для фронтенда)

## Быстрый старт

### Предварительные требования
- Docker и Docker Compose
- Node.js 20+ (для локальной разработки)
- PostgreSQL (для локальной разработки)

### Запуск с Docker (рекомендуется)

1. Клонируйте репозиторий:
```bash
git clone <repository-url>
cd animated-octo-eureka
```

2. Запустите приложение:
```bash
docker-compose up -d
```

3. Откройте браузер:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

### Локальная разработка

#### Backend

1. Перейдите в директорию backend:
```bash
cd backend
```

2. Установите зависимости:
```bash
npm install
```

3. Создайте файл `.env`:
```bash
cp .env.example .env
```

4. Отредактируйте `.env` и укажите параметры подключения к PostgreSQL:
```
DATABASE_URL="postgresql://user:password@localhost:5432/trade_contracts?schema=public"
PORT=3001
NODE_ENV=development
```

5. Примените миграции базы данных:
```bash
npm run prisma:migrate
```

6. Запустите сервер разработки:
```bash
npm run dev
```

Backend будет доступен на http://localhost:3001

#### Frontend

1. Перейдите в директорию frontend:
```bash
cd frontend
```

2. Установите зависимости:
```bash
npm install
```

3. Запустите сервер разработки:
```bash
npm run dev
```

Frontend будет доступен на http://localhost:3000

## Структура проекта

```
animated-octo-eureka/
├── backend/                    # Backend приложение
│   ├── src/
│   │   ├── controllers/       # Контроллеры
│   │   ├── routes/            # Маршруты API
│   │   ├── middleware/        # Middleware (загрузка файлов)
│   │   ├── types/             # TypeScript типы
│   │   └── index.ts           # Входная точка
│   ├── prisma/
│   │   └── schema.prisma      # Схема базы данных
│   ├── uploads/               # Загруженные файлы
│   ├── package.json
│   └── Dockerfile
│
├── frontend/                   # Frontend приложение
│   ├── src/
│   │   ├── components/        # React компоненты
│   │   ├── pages/             # Страницы приложения
│   │   ├── services/          # API сервисы
│   │   ├── types/             # TypeScript типы
│   │   ├── App.tsx            # Главный компонент
│   │   └── main.tsx           # Входная точка
│   ├── package.json
│   ├── Dockerfile
│   └── nginx.conf
│
├── docker-compose.yml          # Docker Compose конфигурация
└── README.md                   # Документация
```

## API Endpoints

### Клиенты
- `GET /api/clients` - Получить всех клиентов
- `GET /api/clients/:id` - Получить клиента по ID
- `POST /api/clients` - Создать клиента
- `PUT /api/clients/:id` - Обновить клиента
- `DELETE /api/clients/:id` - Удалить клиента

### Контракты
- `GET /api/contracts` - Получить все контракты
- `GET /api/contracts/:id` - Получить контракт по ID
- `GET /api/contracts/client/:clientId` - Получить контракты клиента
- `POST /api/contracts` - Создать контракт
- `PUT /api/contracts/:id` - Обновить контракт
- `DELETE /api/contracts/:id` - Удалить контракт

### Товары
- `GET /api/products/contract/:contractId` - Получить товары контракта
- `GET /api/products/:id` - Получить товар по ID
- `POST /api/products` - Добавить товар в контракт
- `PUT /api/products/:id` - Обновить товар
- `DELETE /api/products/:id` - Удалить товар

### Отгрузки
- `GET /api/shipments` - Получить все отгрузки
- `GET /api/shipments/:id` - Получить отгрузку по ID
- `GET /api/shipments/contract/:contractId` - Получить отгрузки контракта
- `POST /api/shipments` - Создать отгрузку
- `PUT /api/shipments/:id` - Обновить отгрузку
- `DELETE /api/shipments/:id` - Удалить отгрузку
- `POST /api/shipments/items` - Добавить товар в отгрузку
- `PUT /api/shipments/items/:id` - Обновить товар в отгрузке
- `DELETE /api/shipments/items/:id` - Удалить товар из отгрузки

### Инвойсы
- `GET /api/invoices` - Получить все инвойсы
- `GET /api/invoices/:id` - Получить инвойс по ID
- `GET /api/invoices/contract/:contractId` - Получить инвойсы контракта
- `POST /api/invoices` - Создать инвойс
- `PUT /api/invoices/:id` - Обновить инвойс
- `PATCH /api/invoices/:id/status` - Обновить статус инвойса
- `DELETE /api/invoices/:id` - Удалить инвойс

### Документы
- `POST /api/documents/upload` - Загрузить документ
- `GET /api/documents/contract/:contractId` - Получить документы контракта
- `GET /api/documents/shipment/:shipmentId` - Получить документы отгрузки
- `GET /api/documents/invoice/:invoiceId` - Получить документы инвойса
- `GET /api/documents/:id` - Получить информацию о документе
- `GET /api/documents/:id/download` - Скачать документ
- `DELETE /api/documents/:id` - Удалить документ

## База данных

Проект использует PostgreSQL с Prisma ORM. Схема включает следующие таблицы:

- **clients** - Клиенты
- **contracts** - Контракты
- **contract_products** - Товары в контрактах
- **shipments** - Отгрузки
- **shipment_items** - Позиции в отгрузках
- **invoices** - Инвойсы
- **documents** - Документы (файлы)

### Статусы

**Контракты:**
- DRAFT - Черновик
- ACTIVE - Активный
- COMPLETED - Завершен
- CANCELLED - Отменен

**Отгрузки:**
- PREPARING - Подготовка
- IN_TRANSIT - В пути
- DELIVERED - Доставлено
- CANCELLED - Отменено

**Инвойсы:**
- ISSUED - Выпущен
- SENT - Отправлен клиенту
- OVERDUE - Просрочен
- PAID - Оплачен
- CANCELLED - Отменен

## Управление базой данных

### Prisma Studio (GUI для базы данных)

```bash
cd backend
npm run prisma:studio
```

Откроется веб-интерфейс на http://localhost:5555

### Создание миграции

```bash
cd backend
npx prisma migrate dev --name migration_name
```

### Применение миграций

```bash
cd backend
npx prisma migrate deploy
```

## Разработка

### Backend

Сервер автоматически перезагружается при изменении файлов благодаря nodemon:

```bash
cd backend
npm run dev
```

### Frontend

Vite обеспечивает горячую перезагрузку:

```bash
cd frontend
npm run dev
```

### Сборка для продакшена

**Backend:**
```bash
cd backend
npm run build
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm run preview
```

## Остановка приложения

```bash
docker-compose down
```

Для удаления всех данных:
```bash
docker-compose down -v
```

## Возможные улучшения

- Аутентификация и авторизация пользователей
- Экспорт данных в Excel/PDF
- Уведомления о приближающихся сроках оплаты
- Интеграция с платежными системами
- Графики и статистика
- Поиск и фильтрация
- Мультиязычность
- API документация (Swagger)
- Тесты (Jest, React Testing Library)

## Лицензия

MIT

## Поддержка

При возникновении проблем создайте Issue в репозитории проекта.
