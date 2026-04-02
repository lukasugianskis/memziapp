# Dynamic Available Dates System - Setup Guide

## Overview
The calendar and time slots in `hire-tutor.html` are now **dynamically managed** through a Node.js server API. Changes made in `admin-available-dates.html` are immediately persisted and reflected on the booking form.

## Architecture

### Components

1. **Node.js Server** (`server.js`)
   - Provides two REST API endpoints
   - Persists data to `available-dates-data.json`
   - Serves static files

2. **Admin Panel** (`admin-available-dates.html`)
   - Login interface (username: `admin`, password: `admin123`)
   - Add/remove dates and time slots
   - Real-time updates to server via API

3. **Booking Form** (`hire-tutor.html`)
   - Dynamically fetches available dates from server on page load
   - Calendar displays only available dates
   - Time slots update based on selected date

4. **Data Storage** (`available-dates-data.json`)
   - Stores available dates and times in JSON format
   - Automatically updated when admin makes changes

## API Endpoints

### GET `/api/available-dates`
Returns all available dates and times.

**Response:**
```json
{
  "2026-03-21": ["09:00", "11:00", "14:00"],
  "2026-03-22": ["10:00", "13:00", "16:00"]
}
```

### POST `/api/available-dates`
Updates the available dates. Requires admin password.

**Request Body:**
```json
{
  "dates": {
    "2026-03-21": ["09:00", "11:00", "14:00"]
  },
  "password": "admin123"
}
```

**Response:**
```json
{
  "success": true
}
```

## How It Works

### Admin Workflow
1. Navigate to `admin-available-dates.html`
2. Login with credentials (admin/admin123)
3. Add dates and times using the form
4. Click "Save Changes" to persist to server
5. Changes are immediately reflected on the booking form

### User Workflow
1. Visit `hire-tutor.html`
2. Page automatically fetches latest available dates from `/api/available-dates`
3. Calendar displays only available dates in yellow
4. User selects a date → time slots populate from server data
5. User selects a time → booking details are prepared

## Key Changes Made

### 1. `hire-tutor.html`
- ❌ **Removed:** Static `available-dates.js` script tag
- ✅ **Added:** Dynamic `fetchAvailableDates()` function that:
  - Calls `/api/available-dates` endpoint
  - Populates `window.AVAILABLE_DATES` object
  - Triggers calendar rendering
  - Handles errors gracefully with fallback to empty dates

### 2. `admin-available-dates.html`
- ✅ **Improved:** Server-based data fetching
- ✅ **Enhanced:** Better error handling with try-catch
- ✅ **Updated:** Success message confirmation
- ✅ **Removed:** Deprecated localStorage code

### 3. `server.js`
- ✅ **Already configured** with necessary endpoints
- Reads/writes from `available-dates-data.json`
- Validates admin password for POST requests

## Running the System

### Start the Server
```bash
cd /Users/lukas/memziapp
node server.js
```

Server will start on `http://localhost:3000`

### Access the System
- **Booking Form:** http://localhost:3000/hire-tutor.html
- **Admin Panel:** http://localhost:3000/admin-available-dates.html

## Data Format

Available dates are stored in `available-dates-data.json` in this format:

```json
{
  "YYYY-MM-DD": ["HH:MM", "HH:MM", ...],
  "YYYY-MM-DD": ["HH:MM", "HH:MM", ...]
}
```

**Example:**
```json
{
  "2026-04-15": ["09:00", "10:00", "14:00"],
  "2026-04-16": ["11:00", "15:00"],
  "2026-04-17": ["09:00", "13:00", "16:00"]
}
```

## Security Notes

- ⚠️ Admin password is hardcoded (`admin123`) - consider moving to environment variables for production
- ✅ POST requests require password validation
- ✅ Data persisted server-side, not client-side

## Troubleshooting

### Calendar shows no available dates
- **Check:** Admin has added dates via admin panel
- **Check:** Server is running and `/api/available-dates` returns data
- **Check:** Browser console for fetch errors

### Changes in admin panel don't appear on booking form
- **Refresh** the booking form page
- **Check:** Network tab for failed API requests
- **Check:** Server logs for errors

### Server won't start
- **Ensure:** Node.js is installed
- **Check:** Port 3000 is not in use
- **Verify:** `available-dates-data.json` exists and is valid JSON

## Future Enhancements

- [ ] Move admin password to environment variables
- [ ] Add database backend (MongoDB/PostgreSQL)
- [ ] Implement real-time updates with WebSockets
- [ ] Add date/time validation
- [ ] Implement backup/restore functionality
- [ ] Add audit logging for admin changes
