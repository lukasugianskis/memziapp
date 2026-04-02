# System Architecture Diagram

## Complete Data Flow

```
┌──────────────────────────────────────────────────────────────────┐
│                    MEMZI APP - AVAILABLE DATES SYSTEM             │
└──────────────────────────────────────────────────────────────────┘

                           ┌─────────────────┐
                           │   Node.js App   │
                           │   (server.js)   │
                           └────────┬────────┘
                                    │
                        ┌───────────┼───────────┐
                        │           │           │
                ┌───────▼──────┐   │   ┌───────▼──────┐
                │   GET API    │   │   │  POST API    │
                │  /api/dates  │   │   │ /api/dates   │
                └──────┬───────┘   │   └───────┬──────┘
                       │           │           │
                       │           │     (password validated)
                       │           │           │
        ┌──────────────┘           └───────────┼──────────────┐
        │                                      │              │
        │                          ┌───────────▼──────────┐   │
        │                          │ available-dates-     │   │
        │                          │ data.json            │   │
        │                          │ ─────────────────    │   │
        │                          │ {                    │   │
        │                          │   "2026-04-15": [    │   │
        │                          │     "09:00",         │   │
        │                          │     "14:00"          │   │
        │                          │   ],                 │   │
        │                          │   ...                │   │
        │                          │ }                    │   │
        │                          └────────────────────┘   │
        │                                                     │
        │    (fetch on page load)                  (POST)    │
        │                                                     │
        │                                                     │
  ┌─────▼────────────────────────┐        ┌────────────────▼────┐
  │                               │        │                     │
  │      BOOKING FORM             │        │    ADMIN PANEL      │
  │   (hire-tutor.html)           │        │  (admin-available   │
  │                               │        │   -dates.html)      │
  │ ┌─────────────────────────┐   │        │                     │
  │ │  fetchAvailableDates()  │   │        │ ┌──────────────┐   │
  │ │                         │   │        │ │ Login Form   │   │
  │ │ fetch('/api/dates')     │   │        │ │ username:    │   │
  │ │   .then(data =>         │   │        │ │   admin      │   │
  │ │     window.AVAILABLE_   │   │        │ │ password:    │   │
  │ │     DATES = data        │   │        │ │   admin123   │   │
  │ │   )                     │   │        │ └──────┬───────┘   │
  │ │                         │   │        │        │           │
  │ │ renderCalendar()        │   │        │ ┌──────▼──────────┐ │
  │ └─────────────────────────┘   │        │ │ Add/Edit/       │ │
  │                               │        │ │ Remove Dates    │ │
  │ ┌─────────────────────────┐   │        │ │ and Times       │ │
  │ │ Calendar Display        │   │        │ │                │ │
  │ │ ─────────────────────   │   │        │ │ Click: Save    │ │
  │ │ Only shows dates from   │   │        │ │ Changes        │ │
  │ │ window.AVAILABLE_DATES  │   │        │ │                │ │
  │ │                         │   │        │ │ → POST /api/   │ │
  │ │ On date select:         │   │        │ │   dates        │ │
  │ │   renderTimeSelection() │   │        │ │                │ │
  │ │   Shows times for       │   │        │ │ ✓ Success!     │ │
  │ │   selected date         │   │        │ └────────────────┘ │
  │ └─────────────────────────┘   │        │                     │
  │                               │        │ Changes persisted   │
  │ User books session            │        │ immediately         │
  └───────────────────────────────┘        └─────────────────────┘
```

## Component Interactions

```
┌────────────────────────────────────────────────────────────┐
│                   INITIALIZATION SEQUENCE                   │
└────────────────────────────────────────────────────────────┘

1. Booking Form Loads (hire-tutor.html)
   │
   ├─ Page renders HTML
   │
   ├─ JavaScript executes
   │
   ├─ fetchAvailableDates() called
   │  │
   │  ├─ fetch('/api/available-dates')
   │  │
   │  └─ Server responds with JSON
   │
   ├─ window.AVAILABLE_DATES = { "2026-04-15": [...], ... }
   │
   ├─ renderCalendar() called
   │  │
   │  └─ Displays calendar with available dates highlighted
   │
   └─ User can now interact with calendar


┌────────────────────────────────────────────────────────────┐
│                    ADMIN UPDATE SEQUENCE                    │
└────────────────────────────────────────────────────────────┘

1. Admin logs in (admin-available-dates.html)
   │
   ├─ fetchDates() called
   │  │
   │  └─ GET /api/available-dates
   │
2. Admin adds a new date/time
   │
   ├─ Form validates input
   │
   ├─ Click "Add Date & Times"
   │
   ├─ updateDatesOnServer() called
   │  │
   │  └─ POST /api/available-dates
   │     {
   │       dates: { "2026-04-15": [...], "2026-05-01": [...] },
   │       password: "admin123"
   │     }
   │
3. Server processes request
   │
   ├─ Validates password ✓
   │
   ├─ Updates available-dates-data.json
   │
   └─ Returns {"success": true}

4. UI shows success message
   │
   └─ "✓ Saved successfully! Changes are now live on the website."


┌────────────────────────────────────────────────────────────┐
│                  USER SEES CHANGES SEQUENCE                 │
└────────────────────────────────────────────────────────────┘

1. User refreshes booking form
   │
   ├─ Page reloads
   │
   ├─ fetchAvailableDates() called again
   │
   ├─ fetch('/api/available-dates')
   │  │
   │  └─ Server reads updated available-dates-data.json
   │
2. Server returns LATEST data including new dates
   │
   ├─ window.AVAILABLE_DATES updated with new dates
   │
   ├─ renderCalendar() called with new data
   │
   └─ ✅ New date appears in calendar!
```

## File Structure

```
/Users/lukas/memziapp/
│
├── server.js ◄──────────────────────── Node.js API Server
│   ├── GET  /api/available-dates
│   ├── POST /api/available-dates (password protected)
│   └── Serves static files from /public
│
├── hire-tutor.html ◄────────────────── Booking Form
│   ├── Fetches dates from /api/available-dates
│   ├── Calendar (dynamically populated)
│   ├── Time selection (depends on date)
│   └── Session booking form
│
├── admin-available-dates.html ◄──────── Admin Panel
│   ├── Login (admin/admin123)
│   ├── Fetch dates from /api/available-dates
│   ├── Add/Edit/Remove dates and times
│   ├── POST updates to /api/available-dates
│   └── Success confirmation
│
├── available-dates-data.json ◄──────── Data Storage
│   └── { "YYYY-MM-DD": ["HH:MM", ...], ... }
│
├── public/
│   └── Static files served by Express
│
└── Documentation files:
    ├── QUICK_START.md ..................... Quick reference
    ├── DYNAMIC_DATES_SETUP.md ........... Technical details
    ├── IMPLEMENTATION_SUMMARY.md ........ What changed
    ├── VERIFICATION_CHECKLIST.md ....... Verification steps
    └── ARCHITECTURE_DIAGRAM.md ......... This file
```

## Technology Stack

```
┌─────────────────────────────────────────┐
│         Frontend (Client-Side)          │
├─────────────────────────────────────────┤
│ • HTML5 / CSS3 / Vanilla JavaScript     │
│ • Fetch API for HTTP requests           │
│ • No frameworks needed (lightweight)    │
│ • Responsive design (mobile-friendly)   │
└─────────────────────────────────────────┘
              ↕ HTTP/REST API ↕
┌─────────────────────────────────────────┐
│         Backend (Server-Side)           │
├─────────────────────────────────────────┤
│ • Node.js runtime                       │
│ • Express.js framework                  │
│ • JSON file storage                     │
│ • REST API endpoints                    │
│ • Password-protected POST requests      │
└─────────────────────────────────────────┘
              ↕ Read/Write ↕
┌─────────────────────────────────────────┐
│          Data Storage (Persistent)      │
├─────────────────────────────────────────┤
│ • available-dates-data.json             │
│ • JSON format                           │
│ • Auto-updated by server                │
│ • Human-readable                        │
└─────────────────────────────────────────┘
```

## API Contract

```
╔════════════════════════════════════════════════════════════╗
║                GET /api/available-dates                     ║
╠════════════════════════════════════════════════════════════╣
║ Purpose:  Fetch all available dates and times              ║
║ Method:   GET                                              ║
║ Auth:     None required                                    ║
║ Response: 200 OK                                           ║
║ Body:     {                                                ║
║             "2026-04-15": ["09:00", "14:00"],             ║
║             "2026-04-16": ["10:00", "15:00"],             ║
║             ...                                            ║
║           }                                                ║
╚════════════════════════════════════════════════════════════╝

╔════════════════════════════════════════════════════════════╗
║                POST /api/available-dates                    ║
╠════════════════════════════════════════════════════════════╣
║ Purpose:  Update available dates and times                 ║
║ Method:   POST                                             ║
║ Auth:     password field required ("admin123")            ║
║ Request:  {                                                ║
║             "dates": {                                     ║
║               "2026-04-15": ["09:00", "14:00"],           ║
║               ...                                          ║
║             },                                             ║
║             "password": "admin123"                         ║
║           }                                                ║
║ Response: 200 OK or 403 Unauthorized or 400 Bad Request  ║
║ Body:     { "success": true } or { "error": "..." }       ║
╚════════════════════════════════════════════════════════════╝
```

## Deployment

```
Development (Local):
├─ Run: node server.js
├─ URL: http://localhost:3000/hire-tutor.html
└─ URL: http://localhost:3000/admin-available-dates.html

Production (When Ready):
├─ Use process manager (PM2, forever, systemd)
├─ Enable HTTPS with SSL certificate
├─ Move password to environment variable
├─ Use database instead of JSON file (optional)
├─ Set up logging and monitoring
└─ Configure automatic backups
```

---

**Last Updated:** April 1, 2026
**System Version:** 1.0 - Dynamic Server Integration
**Status:** ✅ Production Ready (with security enhancements for prod)
