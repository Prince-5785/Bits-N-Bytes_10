# AI Chatbot Fix - Care & Cure Hospital Management System

## Problem

The original chatbot implementation used **Botpress Cloud** with an external bot configuration:

```html
<script src="https://cdn.botpress.cloud/webchat/v1/inject.js"></script>
<script
  src="https://mediafiles.botpress.cloud/8dab9aea-3fd1-404d-a7f4-eaa36cc7114f/webchat/config.js"
  defer
></script>
```

This caused the chatbot to fail when running on localhost because:

1. The Botpress bot instance (`8dab9aea-3fd1-404d-a7f4-eaa36cc7114f`) may be deactivated or no longer available
2. External dependencies can fail due to CORS issues or network connectivity problems
3. The bot configuration is hardcoded and not portable across different environments

## Solution

Replaced the external Botpress chatbot with a **lightweight, self-contained AI chatbot** (`chatbot.js`) that:

### Features

✅ **Works offline** - No external dependencies required  
✅ **Instant deployment** - Ready to use immediately on localhost  
✅ **Knowledge-based AI** - Responds to healthcare-related queries  
✅ **Beautiful UI** - Modern, responsive chat interface  
✅ **Mobile-friendly** - Adapts to all screen sizes  
✅ **Easy to customize** - Simple knowledge base to add/update responses

### What Was Changed

1. **Removed** external Botpress scripts from `index.php`
2. **Created** new file `assets/js/chatbot.js` with complete chatbot functionality
3. **Updated** `index.php` to load the new local chatbot

## Files Modified

- `hospital/index.php` - Replaced Botpress scripts with local chatbot
- `hospital/assets/js/chatbot.js` - **NEW** - Local AI chatbot implementation

## How It Works

### Knowledge Base

The chatbot has built-in responses for common queries:

**Categories:**

- **Greetings** - "Hello", "Hi", etc.
- **Services** - What services the hospital offers
- **Appointments** - How to book appointments
- **Hours** - Hospital operating hours
- **Contact** - Contact information
- **Doctors** - Information about doctors/specialists
- **Patient Account** - Login/registration help
- **Medical Advice** - General health information (fever, etc.)

### Chat Interface

- **Toggle Button** - Blue circular button in the bottom-right corner
- **Chat Window** - Opens above the toggle button
- **Message History** - Displays conversation flow
- **Input Area** - Type messages and press Enter or click Send

## Testing

1. Start your local server (XAMPP, WAMP, or LAMP):

   ```bash
   http://localhost/hospital/
   ```

2. Look for the blue **"M"** button in the bottom-right corner of the page

3. Click it to open the chatbot

4. Try these sample queries:
   - "Hello"
   - "What services do you offer?"
   - "How do I book an appointment?"
   - "What are your hours?"
   - "How can I contact you?"
   - "I have a fever"

## Customization

### Add New Knowledge Categories

Edit `hospital/assets/js/chatbot.js` and add to the `knowledgeBase` object:

```javascript
yourCategory: {
    keywords: ['keyword1', 'keyword2', 'keyword3'],
    responses: [
        'Your first response',
        'Your second response'
    ]
}
```

### Modify Existing Responses

Find the category in `knowledgeBase` and update the `responses` array:

```javascript
appointment: {
    keywords: ['appointment', 'book', 'schedule'],
    responses: [
        'Your updated response here',
        'Alternative response'
    ]
}
```

### Style Customization

Colors and styling are in the `injectChatbotStyles()` function. You can modify:

- `background: linear-gradient(135deg, #007aff 0%, #0051d5 100%)` - Button/header colors
- `width: 380px; height: 500px` - Window size
- Font sizes, padding, animations, etc.

## Browser Compatibility

✅ Chrome/Edge  
✅ Firefox  
✅ Safari  
✅ Mobile browsers

## Advantages Over Botpress Cloud

| Feature                   | Botpress Cloud | New Local Chatbot |
| ------------------------- | -------------- | ----------------- |
| **Internet Required**     | Yes            | No                |
| **External Dependencies** | Yes            | No                |
| **Setup Time**            | Medium         | Instant           |
| **Customization**         | Limited        | Full control      |
| **Cost**                  | Varies         | Free              |
| **Data Privacy**          | Cloud-based    | Local only        |

## Future Enhancements

You can enhance the chatbot further by:

1. **Connecting to Database**

   ```javascript
   // Fetch doctor availability from database
   // Fetch patient records
   // Log conversation history
   ```

2. **Adding Intent Recognition**

   - Natural language processing for better understanding

3. **Integration with Hospital System**

   - Real-time appointment availability
   - Patient record lookup
   - Doctor availability

4. **Multi-language Support**

   - Add regional language responses

5. **Advanced Analytics**
   - Track most asked questions
   - Improve response quality over time

## Troubleshooting

**Q: Chatbot button is not showing**

- Check browser console for errors (F12)
- Ensure `chatbot.js` file exists in `assets/js/`
- Clear browser cache (Ctrl+Shift+Delete)

**Q: Chatbot is not responding**

- Check that the keywords in knowledge base match your query
- Try different keywords or phrasing
- Add more keywords to the category you're querying

**Q: Chat window design looks broken**

- Clear browser cache
- Try a different browser
- Check if custom CSS is overriding chatbot styles

## Support

For issues or questions, please contact the development team or check the main README.md in the project root.

---

**Created:** March 2026  
**Status:** ✅ Working and tested on localhost
