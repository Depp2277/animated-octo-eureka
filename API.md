# API Документация

## Базовый URL
```
http://localhost:3001/api
```

## Клиенты (Clients)

### GET /clients
Получить список всех клиентов

**Response:**
```json
[
  {
    "id": "uuid",
    "name": "ООО Компания",
    "email": "company@example.com",
    "phone": "+7 123 456-78-90",
    "address": "Москва, ул. Примерная, д. 1",
    "country": "Россия",
    "createdAt": "2024-01-01T10:00:00.000Z",
    "updatedAt": "2024-01-01T10:00:00.000Z"
  }
]
```

### GET /clients/:id
Получить клиента по ID

**Response:**
```json
{
  "id": "uuid",
  "name": "ООО Компания",
  "email": "company@example.com",
  "phone": "+7 123 456-78-90",
  "address": "Москва, ул. Примерная, д. 1",
  "country": "Россия",
  "contracts": [...],
  "createdAt": "2024-01-01T10:00:00.000Z",
  "updatedAt": "2024-01-01T10:00:00.000Z"
}
```

### POST /clients
Создать нового клиента

**Request Body:**
```json
{
  "name": "ООО Компания",
  "email": "company@example.com",
  "phone": "+7 123 456-78-90",
  "address": "Москва, ул. Примерная, д. 1",
  "country": "Россия"
}
```

### PUT /clients/:id
Обновить клиента

**Request Body:**
```json
{
  "name": "ООО Новое название",
  "email": "newemail@example.com"
}
```

### DELETE /clients/:id
Удалить клиента

---

## Контракты (Contracts)

### GET /contracts
Получить все контракты

**Response:**
```json
[
  {
    "id": "uuid",
    "contractNumber": "CT-2024-001",
    "clientId": "uuid",
    "client": {
      "id": "uuid",
      "name": "ООО Компания"
    },
    "signDate": "2024-01-01",
    "deliveryDate": "2024-03-01",
    "totalAmount": 100000,
    "currency": "USD",
    "status": "ACTIVE",
    "notes": "Примечание",
    "products": [...],
    "shipments": [...],
    "invoices": [...]
  }
]
```

### GET /contracts/:id
Получить контракт по ID с полной информацией

### GET /contracts/client/:clientId
Получить все контракты клиента

### POST /contracts
Создать новый контракт

**Request Body:**
```json
{
  "contractNumber": "CT-2024-001",
  "clientId": "uuid",
  "signDate": "2024-01-01",
  "deliveryDate": "2024-03-01",
  "totalAmount": 100000,
  "currency": "USD",
  "status": "ACTIVE",
  "notes": "Примечание"
}
```

### PUT /contracts/:id
Обновить контракт

### DELETE /contracts/:id
Удалить контракт

---

## Товары в контрактах (Products)

### GET /products/contract/:contractId
Получить все товары по контракту

**Response:**
```json
[
  {
    "id": "uuid",
    "contractId": "uuid",
    "productName": "Пшеница",
    "quantity": 1000,
    "unit": "т",
    "pricePerUnit": 250,
    "totalPrice": 250000,
    "description": "Пшеница 3-го класса"
  }
]
```

### POST /products
Добавить товар в контракт

**Request Body:**
```json
{
  "contractId": "uuid",
  "productName": "Пшеница",
  "quantity": 1000,
  "unit": "т",
  "pricePerUnit": 250,
  "description": "Пшеница 3-го класса"
}
```

### PUT /products/:id
Обновить товар

### DELETE /products/:id
Удалить товар

---

## Отгрузки (Shipments)

### GET /shipments
Получить все отгрузки

**Response:**
```json
[
  {
    "id": "uuid",
    "contractId": "uuid",
    "shipmentNumber": "SH-2024-001",
    "shipmentDate": "2024-02-01",
    "originLocation": "Новосибирск",
    "destination": "Владивосток",
    "status": "IN_TRANSIT",
    "items": [
      {
        "id": "uuid",
        "contractProductId": "uuid",
        "quantity": 500,
        "notes": "Частичная отгрузка"
      }
    ]
  }
]
```

### GET /shipments/:id
Получить отгрузку по ID

### GET /shipments/contract/:contractId
Получить отгрузки по контракту

### POST /shipments
Создать новую отгрузку

**Request Body:**
```json
{
  "contractId": "uuid",
  "shipmentNumber": "SH-2024-001",
  "shipmentDate": "2024-02-01",
  "originLocation": "Новосибирск",
  "destination": "Владивосток",
  "status": "PREPARING",
  "notes": "Примечание"
}
```

### POST /shipments/items
Добавить товар в отгрузку

**Request Body:**
```json
{
  "shipmentId": "uuid",
  "contractProductId": "uuid",
  "quantity": 500,
  "notes": "Частичная отгрузка"
}
```

### PUT /shipments/:id
Обновить отгрузку

### DELETE /shipments/:id
Удалить отгрузку

---

## Инвойсы (Invoices)

### GET /invoices
Получить все инвойсы

**Response:**
```json
[
  {
    "id": "uuid",
    "contractId": "uuid",
    "invoiceNumber": "INV-2024-001",
    "issueDate": "2024-01-15",
    "sentDate": "2024-01-16",
    "dueDate": "2024-02-15",
    "paidDate": null,
    "amount": 50000,
    "currency": "USD",
    "status": "SENT",
    "notes": "Примечание"
  }
]
```

### GET /invoices/:id
Получить инвойс по ID

### GET /invoices/contract/:contractId
Получить инвойсы по контракту

### POST /invoices
Создать новый инвойс

**Request Body:**
```json
{
  "contractId": "uuid",
  "invoiceNumber": "INV-2024-001",
  "issueDate": "2024-01-15",
  "dueDate": "2024-02-15",
  "amount": 50000,
  "currency": "USD",
  "status": "ISSUED",
  "notes": "Примечание"
}
```

### PATCH /invoices/:id/status
Обновить статус инвойса

**Request Body:**
```json
{
  "status": "SENT",
  "sentDate": "2024-01-16"
}
```

или

```json
{
  "status": "PAID",
  "paidDate": "2024-02-10"
}
```

### PUT /invoices/:id
Обновить инвойс

### DELETE /invoices/:id
Удалить инвойс

---

## Документы (Documents)

### POST /documents/upload
Загрузить документ

**Request (multipart/form-data):**
- `file` - файл (PDF, JPG, PNG)
- `documentType` - тип документа (CONTRACT, BILL_OF_LADING, INVOICE_DOC, CERTIFICATE, OTHER)
- `contractId` - ID контракта (опционально)
- `shipmentId` - ID отгрузки (опционально)
- `invoiceId` - ID инвойса (опционально)
- `notes` - примечание (опционально)

**Response:**
```json
{
  "id": "uuid",
  "fileName": "document-123456789.pdf",
  "originalName": "contract.pdf",
  "filePath": "uploads/contracts/document-123456789.pdf",
  "fileSize": 102400,
  "mimeType": "application/pdf",
  "documentType": "CONTRACT",
  "contractId": "uuid",
  "uploadedAt": "2024-01-01T10:00:00.000Z"
}
```

### GET /documents/contract/:contractId
Получить документы контракта

### GET /documents/shipment/:shipmentId
Получить документы отгрузки

### GET /documents/invoice/:invoiceId
Получить документы инвойса

### GET /documents/:id
Получить информацию о документе

### GET /documents/:id/download
Скачать документ

### DELETE /documents/:id
Удалить документ

---

## Статусы

### Статусы контрактов (ContractStatus)
- `DRAFT` - Черновик
- `ACTIVE` - Активный
- `COMPLETED` - Завершен
- `CANCELLED` - Отменен

### Статусы отгрузок (ShipmentStatus)
- `PREPARING` - Подготовка
- `IN_TRANSIT` - В пути
- `DELIVERED` - Доставлено
- `CANCELLED` - Отменено

### Статусы инвойсов (InvoiceStatus)
- `ISSUED` - Выпущен
- `SENT` - Отправлен клиенту
- `OVERDUE` - Просрочен
- `PAID` - Оплачен
- `CANCELLED` - Отменен

### Типы документов (DocumentType)
- `CONTRACT` - Контракт
- `BILL_OF_LADING` - Коносамент
- `INVOICE_DOC` - Инвойс (документ)
- `CERTIFICATE` - Сертификат
- `OTHER` - Другое

---

## Коды ошибок

- `200` - OK
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error
