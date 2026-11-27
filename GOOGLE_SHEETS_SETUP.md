# Google Sheets Connection Guide for Manify Media

Your contact proposal form is now pre-wired to save every submission directly to any Google Sheet.

Follow these 4 simple steps to connect your sheet in under 2 minutes:

---

### Step 1: Create your Google Sheet
1. Open [Google Sheets](https://sheets.new) and name it **"Manify Media Inquiries"**.
2. In the first row (Row 1), add these column headers:
   - **Column A**: `Timestamp`
   - **Column B**: `Name`
   - **Column C**: `Email`
   - **Column D**: `Brand / Company`
   - **Column E**: `Budget Range`
   - **Column F**: `Project Details / Vision`

---

### Step 2: Open Apps Script & Paste Code
1. In your Google Sheet, click **Extensions** > **Apps Script**.
2. Delete any default code in the editor and paste the following script:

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

    var timestamp = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    var name = data.name || "";
    var email = data.email || "";
    var brand = data.brand || "";
    var budgetRange = data.budgetRange || "";
    var message = data.message || "";

    // Append inquiry as a new row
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

3. Click the **Save** icon (disk).

---

### Step 3: Deploy as Web App
1. At the top right of Apps Script, click the blue **Deploy** button > **New deployment**.
2. Click the gear icon next to "Select type" and choose **Web app**.
3. Fill in the deployment settings:
   - **Description**: `Manify Media Inquiries Webhook`
   - **Execute as**: `Me (your email)`
   - **Who has access**: `Anyone` *(Crucial so the website can submit without requiring Google sign-in)*
4. Click **Deploy**.
5. Copy the generated **Web App URL** (looks like `https://script.google.com/macros/s/.../exec`).

---

### Step 4: Add URL to your Website
Create or edit `.env.local` inside `manify-media-portfolio`:

```env
NEXT_PUBLIC_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID_HERE/exec
GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID_HERE/exec
```

*(You can also just paste your Web App URL in our chat, and I will configure it into `.env.local` for you immediately!)*

---

### How It Works:
* When a visitor submits the brief on the website, it submits securely to `/api/contact`.
* The server sends the data with timestamp, client name, email, brand, budget, and vision directly to your Google Sheet.
* New submissions will appear instantly on your sheet!
