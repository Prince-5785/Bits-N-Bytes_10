# Quick Start Guide - Testing the AI Chatbot

## Step 1: Setup Your Local Server

```bash
# For XAMPP (Windows/Mac/Linux)
cd xampp/htdocs/
# Copy hospital folder here

# For WAMP (Windows)
cd wamp/www/
# Copy hospital folder here

# For LAMP (Linux)
cd /var/www/html/
# Copy hospital folder here
```

## Step 2: Start Your Server

- **XAMPP:** Open XAMPP Control Panel → Click "Start" on Apache
- **WAMP:** Click on WAMP icon in system tray → Click "Start All Services"
- **LAMP:** `sudo systemctl start apache2`

## Step 3: Open the Website

Navigate to: `http://localhost/hospital/`

## Step 4: Test the Chatbot

1. Look for the blue **"M"** button in the **bottom-right corner**
2. Click it to open the chat window
3. Type a message and press **Enter** or click the send button

## Sample Chat Queries to Try

```
User: Hello
Bot: Welcome to MED AI! How can I help you?

User: What services do you offer?
Bot: We offer comprehensive healthcare services including:
    • Patient Management
    • Appointment Scheduling
    • Medical History Tracking
    • Doctor Consultations
    • Emergency Care

User: How do I book an appointment?
Bot: To book an appointment, please click the "Book an Appointment" button...

User: What are your contact details?
Bot: You can reach us at:
    📍 Address: Street Number 299, DJ Block, Newtown...
    📞 Phone: +91 33 2476 5102
    📧 Email: ApolloHospitalshospitalmanagementsystem@gmail.com

User: I have a fever
Bot: I understand you're concerned about fever. While I can provide
general information, please consult a healthcare professional...
```

## What Was Fixed

**Before:**

- ❌ Chatbot used external Botpress Cloud service
- ❌ Required internet connection
- ❌ Hardcoded bot ID that may not be available
- ❌ Failed to load on localhost

**After:**

- ✅ Chatbot is completely self-contained
- ✅ Works offline without external dependencies
- ✅ Immediately functional on localhost
- ✅ Beautiful, modern UI
- ✅ Easy to customize and extend

## Files Changed

| File                            | Change                                         |
| ------------------------------- | ---------------------------------------------- |
| `hospital/index.php`            | Removed Botpress scripts, added local chatbot  |
| `hospital/assets/js/chatbot.js` | **NEW FILE** - Complete chatbot implementation |
| `CHATBOT_FIX.md`                | **NEW FILE** - Detailed documentation          |

## Key Features

- 🤖 **AI-Powered Responses** - Knowledge base with healthcare information
- 🎨 **Modern Design** - Beautiful gradient UI matching healthcare theme
- 📱 **Responsive** - Works on desktop, tablet, and mobile
- ⚡ **Instant** - No loading delays or external dependencies
- 🔧 **Customizable** - Easy to add/modify responses
- 🔒 **Secure** - All data stays local, no cloud services

## Customizing the Chatbot

To add your own responses, edit `hospital/assets/js/chatbot.js`:

Find the `knowledgeBase` object and add:

```javascript
insurance: {
    keywords: ['insurance', 'payment', 'coverage'],
    responses: [
        'We accept various insurance plans...',
        'Payment options include...'
    ]
}
```

## Browser Compatibility

Works on all modern browsers:

- Chrome/Edge ✅
- Firefox ✅
- Safari ✅
- Mobile browsers ✅

## If Something Goes Wrong

**Chatbot not showing?**

1. Hard refresh page: `Ctrl+Shift+R` (or `Cmd+Shift+R` on Mac)
2. Check browser console: `F12` → Console tab
3. Verify `chatbot.js` exists: `hospital/assets/js/chatbot.js`

**Not responding to queries?**

1. Try different keywords
2. Check the knowledge base in `chatbot.js`
3. Look at the keywords array for each category

---

**Questions?** Check `CHATBOT_FIX.md` for detailed documentation!

Happy chatting! 🚀
