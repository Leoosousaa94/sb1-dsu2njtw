# API Documentation

## 🔗 Base URL
```
Production: https://api.digitalmarket.com
Development: http://localhost:4000
```

## 🔐 Authentication

### JWT Token
```javascript
// Include in all authenticated requests
Authorization: Bearer <jwt_token>
```

### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response:
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user_id",
    "email": "user@example.com",
    "name": "User Name",
    "role": "producer"
  }
}
```

### Register
```http
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "User Name",
  "role": "producer"
}
```

## 👤 User Management

### Get User Profile
```http
GET /users/profile
Authorization: Bearer <token>

Response:
{
  "id": "user_id",
  "email": "user@example.com",
  "name": "User Name",
  "role": "producer",
  "created_at": "2024-01-01T00:00:00Z"
}
```

### Update Profile
```http
PUT /users/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Updated Name",
  "bio": "User biography"
}
```

## 📦 Product Management

### Get Products
```http
GET /products?page=1&limit=20&category=marketing&search=course

Response:
{
  "products": [
    {
      "id": "product_id",
      "title": "Digital Marketing Course",
      "description": "Complete marketing course",
      "price": 99.99,
      "category": "Marketing",
      "image_url": "https://...",
      "producer": {
        "id": "producer_id",
        "name": "Producer Name"
      },
      "commission_rate": 30,
      "sales_count": 156,
      "rating": 4.8
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "pages": 5
  }
}
```

### Create Product
```http
POST /products
Authorization: Bearer <token>
Content-Type: multipart/form-data

{
  "title": "New Product",
  "description": "Product description",
  "price": 49.99,
  "category": "Programming",
  "tags": ["javascript", "react"],
  "commission_rate": 25,
  "file": <binary_file_data>,
  "image": <image_file_data>
}
```

### Update Product
```http
PUT /products/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated Product Title",
  "price": 59.99,
  "description": "Updated description"
}
```

### Delete Product
```http
DELETE /products/:id
Authorization: Bearer <token>
```

## 🎯 Affiliate System

### Generate Affiliate Link
```http
POST /affiliates/links
Authorization: Bearer <token>
Content-Type: application/json

{
  "product_id": "product_id"
}

Response:
{
  "affiliate_link": "https://digitalmarket.com/ref/ABC123/product_id",
  "unique_code": "ABC123",
  "commission_rate": 30
}
```

### Get Affiliate Stats
```http
GET /affiliates/stats?period=month

Response:
{
  "total_clicks": 1256,
  "total_conversions": 89,
  "total_commission": 2840.50,
  "conversion_rate": 7.08,
  "top_products": [
    {
      "product_id": "prod_1",
      "title": "Product Name",
      "clicks": 450,
      "conversions": 32,
      "commission": 960.00
    }
  ]
}
```

### Get Commission History
```http
GET /affiliates/commissions?page=1&limit=20

Response:
{
  "commissions": [
    {
      "id": "comm_id",
      "product_title": "Product Name",
      "amount": 30.00,
      "status": "paid",
      "created_at": "2024-01-01T00:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "total": 50
  }
}
```

## 💳 Payment Processing

### Create Payment Intent
```http
POST /payments/create-intent
Authorization: Bearer <token>
Content-Type: application/json

{
  "product_ids": ["prod_1", "prod_2"],
  "affiliate_code": "ABC123"
}

Response:
{
  "client_secret": "pi_1234_secret_5678",
  "amount": 9999,
  "currency": "eur"
}
```

### Confirm Payment
```http
POST /payments/confirm
Authorization: Bearer <token>
Content-Type: application/json

{
  "payment_intent_id": "pi_1234567890",
  "payment_method_id": "pm_1234567890"
}
```

### Get Purchase History
```http
GET /purchases?page=1&limit=20

Response:
{
  "purchases": [
    {
      "id": "purchase_id",
      "product": {
        "id": "product_id",
        "title": "Product Title",
        "file_url": "https://secure-download-link"
      },
      "amount": 99.99,
      "status": "completed",
      "download_count": 3,
      "created_at": "2024-01-01T00:00:00Z"
    }
  ]
}
```

## 📊 Analytics

### Dashboard Stats
```http
GET /analytics/dashboard
Authorization: Bearer <token>

Response:
{
  "total_sales": 45231.50,
  "total_products": 1234,
  "total_users": 5678,
  "conversion_rate": 3.24,
  "sales_trend": [
    {
      "month": "2024-01",
      "sales": 12,
      "revenue": 1200.00
    }
  ]
}
```

### Product Analytics
```http
GET /analytics/products/:id
Authorization: Bearer <token>

Response:
{
  "views": 2456,
  "purchases": 156,
  "conversion_rate": 6.35,
  "revenue": 15444.00,
  "affiliate_sales": 78,
  "direct_sales": 78,
  "refunds": 3
}
```

## 🔍 Search & Filtering

### Search Products
```http
GET /search?q=marketing&category=business&min_price=50&max_price=200&sort=rating

Response:
{
  "results": [...],
  "facets": {
    "categories": {
      "Marketing": 45,
      "Business": 32
    },
    "price_ranges": {
      "0-50": 12,
      "50-100": 23,
      "100+": 18
    }
  }
}
```

## 📧 Notifications

### Get Notifications
```http
GET /notifications?unread_only=true

Response:
{
  "notifications": [
    {
      "id": "notif_id",
      "type": "sale",
      "title": "New sale!",
      "message": "You earned €30 commission",
      "read": false,
      "created_at": "2024-01-01T00:00:00Z"
    }
  ]
}
```

### Mark as Read
```http
PUT /notifications/:id/read
Authorization: Bearer <token>
```

## 🛡️ Error Responses

### Standard Error Format
```json
{
  "error": {
    "code": "INVALID_REQUEST",
    "message": "The request is invalid",
    "details": {
      "field": "email",
      "issue": "Invalid email format"
    }
  }
}
```

### Common Error Codes
- `UNAUTHORIZED` (401): Invalid or missing token
- `FORBIDDEN` (403): Insufficient permissions
- `NOT_FOUND` (404): Resource not found
- `VALIDATION_ERROR` (422): Invalid input data
- `RATE_LIMITED` (429): Too many requests
- `INTERNAL_ERROR` (500): Server error

## 🔒 Rate Limiting

### Limits by Endpoint
- Authentication: 5 requests/minute
- Product creation: 10 requests/hour
- File upload: 5 requests/hour
- General API: 100 requests/15 minutes

### Headers
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1609459200
```

## 📤 Webhooks

### Stripe Webhooks
```http
POST /webhooks/stripe
Content-Type: application/json
Stripe-Signature: <signature>

{
  "type": "payment_intent.succeeded",
  "data": {
    "object": {
      "id": "pi_1234567890",
      "amount": 9999,
      "metadata": {
        "product_ids": "prod_1,prod_2",
        "affiliate_code": "ABC123"
      }
    }
  }
}
```

### Custom Webhooks
```http
POST /webhooks/affiliate-sale
Content-Type: application/json
X-Webhook-Signature: <signature>

{
  "event": "affiliate_sale",
  "data": {
    "affiliate_id": "aff_123",
    "product_id": "prod_456",
    "commission_amount": 30.00,
    "sale_id": "sale_789"
  }
}
```

## 🧪 Testing

### Test Endpoints
```bash
# Health check
curl https://api.digitalmarket.com/health

# Test authentication
curl -X POST https://api.digitalmarket.com/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```

### Postman Collection
Import the provided Postman collection for complete API testing:
`./api-docs/digitalmarket-api.postman_collection.json`

## 📋 SDK Integration

### JavaScript SDK
```javascript
import { DigitalMarketAPI } from '@digitalmarket/sdk';

const api = new DigitalMarketAPI({
  apiKey: 'your-api-key',
  environment: 'production'
});

// Get products
const products = await api.products.list({
  category: 'marketing',
  limit: 20
});

// Create affiliate link
const link = await api.affiliates.createLink('product_id');
```

---

For more detailed examples and advanced usage, refer to the complete API reference documentation.