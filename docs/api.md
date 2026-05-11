# DRAINER PRO — API Документация

## Эндпоинты

### POST /api/check-event
Отправка события от дрейнера в бота.

**Заголовки:**
- X-API-Key: ключ из config.js
- Content-Type: application/json

**Тело:**
```json
{
  "check_id": "abc123",
  "event": "drain_complete",
  "data": {
    "victim": "0x...",
    "network": "ethereum",
    "tokens": ["USDT", "USDC"],
    "totalUsd": 1500.00,
    "txHash": "0x..."
  },
  "timestamp": "2026-01-01T00:00:00Z"
}