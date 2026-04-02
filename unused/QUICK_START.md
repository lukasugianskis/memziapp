# Quick Start - Dynamic Available Dates System

## 🚀 Getting Started

### 1. Start the Server
```bash
cd /Users/lukas/memziapp
node server.js
```
✅ Server runs on http://localhost:3000

### 2. Access Admin Panel
Navigate to: **http://localhost:3000/admin-available-dates.html**

**Login Credentials:**
- Username: `admin`
- Password: `admin123`

### 3. Add Available Dates & Times
1. Click "Add Date" and select a date
2. Click "Add Time" and add one or more time slots
3. Click "Add Date & Times" button
4. Repeat for more dates
5. Click "Save Changes" to persist

### 4. View Booking Form
Navigate to: **http://localhost:3000/hire-tutor.html**

✅ Calendar will show only the dates you added in the admin panel
✅ Selecting a date shows the available times
✅ Changes made in admin panel appear immediately after refresh

## 📊 How Data Flows

```
Admin Panel (edit dates/times)
        ↓
POST /api/available-dates
        ↓
Server stores in available-dates-data.json
        ↓
Booking Form fetches via GET /api/available-dates on page load
        ↓
Calendar displays available dates dynamically
```

## 🔄 Real-time Testing

1. **Admin Panel:** Add a new date (e.g., 2026-05-01) with a time (e.g., 15:00)
2. Click "Save Changes"
3. **Booking Form:** Refresh the page
4. ✅ The new date should appear in the calendar in yellow

## ⚙️ Server API Endpoints

### Get Available Dates
```bash
curl http://localhost:3000/api/available-dates
```

### Update Available Dates
```bash
curl -X POST http://localhost:3000/api/available-dates \
  -H "Content-Type: application/json" \
  -d '{
    "dates": {
      "2026-05-01": ["09:00", "14:00"]
    },
    "password": "admin123"
  }'
```

## 🛑 Stopping the Server

Press `Ctrl+C` in the terminal running the server.

## 📝 Data Storage Location

Available dates are stored in: `/Users/lukas/memziapp/available-dates-data.json`

You can manually edit this file, but it's recommended to use the admin panel for consistency.

## ❓ Troubleshooting

| Issue | Solution |
|-------|----------|
| Calendar shows no dates | Make sure dates are added in admin panel and "Save Changes" is clicked |
| Changes don't appear | Refresh the booking form page |
| Server won't start | Verify port 3000 is available: `lsof -i :3000` |
| Login fails | Check credentials (admin/admin123) |

## 📚 Documentation

See `DYNAMIC_DATES_SETUP.md` for complete technical documentation.
