# Testing Guide - Dynamic Available Dates System

## Setup

1. **Start the server:**
   ```bash
   cd /Users/lukas/memziapp
   node server.js
   ```
   ✅ Server runs on http://localhost:3000

2. **Verify server is running:**
   ```bash
   curl http://localhost:3000/api/available-dates
   ```
   ✅ Should return JSON with available dates

## Test Scenarios

### Test 1: Admin Panel Login

**Steps:**
1. Navigate to http://localhost:3000/admin-available-dates.html
2. Enter username: `admin`
3. Enter password: `admin123`
4. Click "Login"

**Expected Result:**
- ✅ Login box disappears
- ✅ Admin panel appears
- ✅ Existing dates/times load from server

**If it fails:**
- Check browser console for errors: F12 → Console
- Verify server is running: `ps aux | grep node`
- Check network tab for failed requests

---

### Test 2: Add New Date

**Steps:**
1. In admin panel, click "Add Date" field
2. Select a future date (e.g., 2026-05-15)
3. Click "Add Time" field
4. Enter a time (e.g., 10:00)
5. Click "Add Time" button
6. Verify time chip appears
7. Click "Add Date & Times" button

**Expected Result:**
- ✅ New date appears in dates list
- ✅ Time shows in date item
- ✅ Form resets

**If it fails:**
- Verify date is in future
- Check time format is HH:MM
- Look at console for JavaScript errors

---

### Test 3: Save Changes to Server

**Steps:**
1. Add a new date (see Test 2)
2. Click "Save Changes" button
3. Wait for response

**Expected Result:**
- ✅ Success message appears
- ✅ Green checkmark shows
- ✅ Message says "Saved successfully! Changes are now live..."
- ✅ Output code displays in textarea

**If it fails:**
- Check browser console: F12 → Console
- Check Network tab: F12 → Network → look for `/api/available-dates` POST
- Verify password is correct in code

---

### Test 4: Delete Date

**Steps:**
1. In admin panel, find an existing date
2. Click "Delete Date" button on that date item
3. Confirm deletion in popup

**Expected Result:**
- ✅ Date disappears from list
- ✅ Server updated immediately
- ✅ Data saved to `available-dates-data.json`

**Verification:**
```bash
curl http://localhost:3000/api/available-dates | grep "2026-04-15"
```
(Use the date you deleted - should not appear)

---

### Test 5: Add Time to Existing Date

**Steps:**
1. In admin panel, find an existing date
2. Scroll to "Add Time" section in that date item
3. Enter a new time (e.g., 16:00)
4. Click "Add Time" button

**Expected Result:**
- ✅ New time chip appears
- ✅ Time added to list
- ✅ Server updated immediately

**Verification:**
```bash
curl http://localhost:3000/api/available-dates
```
Look for date with new time

---

### Test 6: Booking Form Loads Dates

**Steps:**
1. Navigate to http://localhost:3000/hire-tutor.html
2. Scroll to calendar section
3. Observe calendar

**Expected Result:**
- ✅ Calendar displays with month
- ✅ Available dates highlighted in yellow
- ✅ Only dates from server data show highlighted
- ✅ Navigation arrows work (< >)

**If calendar is empty:**
- Ensure admin added dates
- Refresh page (Cmd+R)
- Check console: F12 → Console for fetch errors

---

### Test 7: Select Date Shows Times

**Steps:**
1. On booking form, scroll to calendar
2. Click on a yellow (available) date
3. Observe "Choose a time" section below calendar

**Expected Result:**
- ✅ Time buttons appear below calendar
- ✅ Times match what admin added
- ✅ "Time" section header shows
- ✅ Times are clickable

**If no times appear:**
- Verify date was selected
- Check if date has times in admin panel
- Refresh page and try again

---

### Test 8: Select Time

**Steps:**
1. Select a date (see Test 7)
2. Click one of the time buttons

**Expected Result:**
- ✅ Time button changes color (darker yellow)
- ✅ Time button shows as "selected"
- ✅ Time is stored for form submission

**If button doesn't change:**
- Ensure JavaScript is enabled
- Check console for errors
- Try different date/time

---

### Test 9: Real-time Sync Test

**Steps:**
1. Open two browser windows/tabs
2. Tab 1: http://localhost:3000/admin-available-dates.html (logged in)
3. Tab 2: http://localhost:3000/hire-tutor.html
4. In Tab 1: Add a completely new date (e.g., 2026-06-01)
5. In Tab 1: Click "Save Changes"
6. In Tab 2: Refresh page (Cmd+R)

**Expected Result:**
- ✅ New date appears in Tab 2 calendar
- ✅ Can click new date and see times
- ✅ Proof that changes sync across users

---

### Test 10: API Direct Testing

**Test GET endpoint:**
```bash
curl http://localhost:3000/api/available-dates | head -50
```

**Expected Result:**
- ✅ Returns JSON
- ✅ Contains dates as keys
- ✅ Contains time arrays as values

**Example Response:**
```json
{
  "2026-03-21": ["09:00", "11:00"],
  "2026-04-15": ["10:00", "14:00", "16:00"]
}
```

---

**Test POST endpoint (add dates via curl):**
```bash
curl -X POST http://localhost:3000/api/available-dates \
  -H "Content-Type: application/json" \
  -d '{
    "dates": {
      "2026-07-01": ["09:00", "11:00"]
    },
    "password": "admin123"
  }'
```

**Expected Result:**
- ✅ Returns: `{"success":true}`
- ✅ Date added to server
- ✅ Date appears in booking form after refresh

---

**Test POST with wrong password:**
```bash
curl -X POST http://localhost:3000/api/available-dates \
  -H "Content-Type: application/json" \
  -d '{
    "dates": {"2026-07-01": ["09:00"]},
    "password": "wrong"
  }'
```

**Expected Result:**
- ✅ Returns: `{"error":"Unauthorized"}`
- ✅ HTTP 403 status
- ✅ Date NOT added

---

### Test 11: Error Handling

**Test network failure:**
1. Stop server: Ctrl+C
2. In booking form, refresh page
3. Observe calendar

**Expected Result:**
- ✅ Calendar still renders
- ✅ No dates highlighted (fallback)
- ✅ Console shows error message
- ✅ Page doesn't crash

**Test invalid password:**
1. In admin panel, open browser DevTools
2. In Console, run:
   ```javascript
   fetch('/api/available-dates', {
     method: 'POST',
     headers: {'Content-Type': 'application/json'},
     body: JSON.stringify({
       dates: {"2026-08-01": ["10:00"]},
       password: "wrongpassword"
     })
   }).then(r => r.json()).then(d => console.log(d))
   ```

**Expected Result:**
- ✅ Console shows: `{error: "Unauthorized"}`
- ✅ No data updated
- ✅ Alert shows in admin panel

---

## Test Report Template

```
Date: ___________
Tester: ___________

Test Results:
├─ [ ] Test 1: Admin Login - PASS / FAIL
├─ [ ] Test 2: Add Date - PASS / FAIL
├─ [ ] Test 3: Save Changes - PASS / FAIL
├─ [ ] Test 4: Delete Date - PASS / FAIL
├─ [ ] Test 5: Add Time - PASS / FAIL
├─ [ ] Test 6: Form Loads Dates - PASS / FAIL
├─ [ ] Test 7: Select Date Shows Times - PASS / FAIL
├─ [ ] Test 8: Select Time - PASS / FAIL
├─ [ ] Test 9: Real-time Sync - PASS / FAIL
├─ [ ] Test 10: API Direct - PASS / FAIL
└─ [ ] Test 11: Error Handling - PASS / FAIL

Issues Found:
1. _______________________________
2. _______________________________
3. _______________________________

Overall Status: [ ] PASS [ ] FAIL
```

---

## Quick Sanity Check (2 min)

```bash
# 1. Start server
cd /Users/lukas/memziapp && node server.js

# 2. In new terminal, check API
curl http://localhost:3000/api/available-dates

# 3. In browser:
#    - Visit http://localhost:3000/admin-available-dates.html
#    - Login (admin/admin123)
#    - Add a date (e.g., 2026-05-20)
#    - Save
#    - Go to http://localhost:3000/hire-tutor.html
#    - Refresh
#    - ✅ New date appears in calendar
```

---

**Testing Complete!** ✅

If all tests pass, the system is production-ready for your use case.

For issues, check:
1. Browser console: F12 → Console tab
2. Network requests: F12 → Network tab
3. Server terminal: Any error messages?
4. File: Does `available-dates-data.json` exist?
