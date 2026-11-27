# Google Sheets Integration Guide for Manify Media

Connect your website proposal form directly to any Google Sheet in 2 minutes.

---

### Step 1: Open or Create your Google Sheet
1. Open [Google Sheets](https://sheets.new) and name it **"Manify Media Inquiries"**.
2. In the first row (Row 1), add these column headers:
   - **Column A**: `Timestamp`
   - **Column B**: `Name`
   - **Column C**: `Email`
   - **Column D**: `Brand / Company`
   - **Column E**: `Budget Range`
   - **Column F**: `Project Details / Vision`

---

### Step 2: Add Google Apps Script
1. In your Google Sheet, click **Extensions** > **Apps Script**.
2. Delete any code in the editor and paste the following:

```javascript
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = {};

    // Support both JSON payloads and form-encoded data
    if (e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (err) {
        data = e.parameter || {};
      }
    } else {
      data = e.parameter || {};
    }

    var timestamp = new Date();
    var name = data.name || "";
    var email = data.email || "";
    var brand = data.brand || "";
    var budgetRange = data.budgetRange || "";
    var message = data.message || "";

    // Append to sheet
    sheet.appendRow([timestamp, name, email, brand, budgetRange, message]);

    return ContentService.createTextOutput(
      JSON.stringify({ status: "success", message: "Inquiry saved successfully" })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: "error", error: error.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
```

3. Click **Save** (disk icon).

---

### Step 3: Deploy as Web App
1. Click the blue **Deploy** button > **New deployment**.
2. Select type: **Web app** (gear icon > Web app).
3. Set:
   - **Description**: `Manify Media Contact Form Webhook`
   - **Execute as**: `Me (your email)`
   - **Who has access**: `Anyone` *(Crucial so the website can submit without logging in)*
4. Click **Deploy**.
5. Copy the **Web App URL** (looks like `https://script.google.com/macros/s/.../exec`).

---

### Step 4: Add URL to Website
Paste the copied Web App URL into `manify-media-portfolio/.env.local`:

```env
NEXT_PUBLIC_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID_HERE/exec
```

Your contact form will now automatically append every inquiry directly to your Google Sheet!
