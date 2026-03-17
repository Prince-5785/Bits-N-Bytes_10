# 🎯 Quick Setup Guide - Hospital Management System on Localhost

## 5-Minute Quick Start

### Prerequisites Check:

- [ ] XAMPP/WAMP/LAMP installed and running
- [ ] Apache is running
- [ ] MySQL is running
- [ ] Hospital folder is in htdocs (or www)

---

## STEP-BY-STEP INSTRUCTIONS

### STEP 1: Verify Server is Running

**For XAMPP (Mac):**

```bash
# Check if Apache is running
ps aux | grep apache

# Start if needed
sudo /Applications/XAMPP/bin/apache_ctl start
sudo /Applications/XAMPP/bin/mysql_ctl start
```

**For XAMPP (Windows):**

- Open XAMPP Control Panel
- See if Apache and MySQL show "Running" with green color

**For WAMP:**

- Check system tray icon (should be green)

### STEP 2: Verify Hospital Folder Location

**The folder should be here:**

**For XAMPP (Mac):**

```bash
ls -la /Applications/XAMPP/htdocs/hospital/
```

**For XAMPP (Windows):**

```cmd
dir C:\xampp\htdocs\hospital\
```

**If NOT there, copy it:**

**Mac:**

```bash
cp -r /Users/princegupta/Bits-N-Bytes_10/Hospital-Management-System-PHP/hospital \
    /Applications/XAMPP/htdocs/
```

**Windows (Command Prompt as Admin):**

```cmd
cd C:\xampp\htdocs
xcopy "C:\Users\<YourUsername>\Downloads\hospital" hospital /E /I
```

### STEP 3: Open PHPMyAdmin

In your browser, go to:

```
http://localhost/phpmyadmin/
```

**You should see:**

- PHPMyAdmin dashboard
- Left sidebar with databases

### STEP 4: Create Database

1. **Look at left sidebar**
2. **Click "+ New"** button
3. **Type database name:** `hms`
4. **Collation:** `utf8_general_ci`
5. **Click "Create"**
6. **Wait for success message** ✅

### STEP 5: Import SQL File

1. **Click on `hms` database** (in left sidebar)
2. **Click "Import" tab** (top menu)
3. **Click "Choose File"** button
4. **Navigate to SQL file:**
   ```
   Hospital-Management-System-PHP/SQL File/hms.sql
   ```
5. **Click "Import"** button
6. **Wait for completion** (you'll see "67 queries executed")

### STEP 6: Test the Application

**Open these URLs in your browser:**

#### 1. **Main Frontend:**

```
http://localhost/hospital/
```

**You should see:**

- Hospital Management System homepage
- Blue "M" AI chatbot button (bottom-right)
- Navigation menu
- Services section
- Doctor information

#### 2. **User Login:**

```
http://localhost/hospital/hms/user-login.php
```

**Test credentials:**

- **Username:** User (test account)
- **Password:** 123456 (default password)

#### 3. **Admin Panel:**

```
http://localhost/hospital/hms/admin/
```

**Test credentials:**

- **Username:** admin
- **Password:** 123456

#### 4. **Doctor Panel:**

```
http://localhost/hospital/hms/doctor/
```

**Test credentials:**

- **Username:** doctor (test doctor)
- **Password:** 123456

---

## ✅ Verification Checklist

After setup, verify everything works:

- [ ] Can access `http://localhost/hospital/`
- [ ] Homepage loads without errors
- [ ] Blue AI chatbot button visible
- [ ] Click chatbot button opens chat window
- [ ] Can type "Hello" and bot responds
- [ ] Can click "Book an Appointment"
- [ ] User login page accessible
- [ ] Can login with test credentials
- [ ] Admin panel loads
- [ ] Doctor panel loads
- [ ] Contact form visible and functional
- [ ] No red errors in browser console (F12)

---

## 🆘 Troubleshooting

### Issue 1: "Cannot connect to database"

**Solution:**

1. Check MySQL is running
2. Verify database `hms` exists (in PHPMyAdmin)
3. Verify SQL was imported
4. Check credentials in `hospital/hms/include/config.php`:
   ```php
   define('DB_SERVER','localhost');
   define('DB_USER','root');
   define('DB_PASS' ,'');  // Empty password (default)
   define('DB_NAME', 'hms');
   ```

### Issue 2: "404 - File not found"

**Solution:**

1. Verify hospital folder is in correct location
2. Check spelling: should be `hospital` (lowercase)
3. Verify all files copied correctly
4. Restart Apache

### Issue 3: "Chatbot not showing"

**Solution:**

1. Check if `hospital/assets/js/chatbot.js` exists
2. Check browser console for errors (F12)
3. Clear browser cache (Ctrl+Shift+Delete)
4. Try different browser

### Issue 4: "Blank page / No styling"

**Solution:**

1. Check if CSS files loaded (F12 → Network tab)
2. Verify file paths in HTML are relative
3. Check permissions on asset folders
4. Restart Apache

### Issue 5: "MySQL password not working"

**Solution:**

1. If using XAMPP default, password should be empty ('')
2. If you set a password, update `config.php`:
   ```php
   define('DB_PASS', 'your_password');
   ```
3. Test connection in PHPMyAdmin

---

## 📁 Important File Locations

**Main files you need:**

```
hospital/
├── index.php                    ← Homepage
├── Contact.html                 ← Contact page
├── style.css                    ← Main styling
├── hms/
│   ├── include/
│   │   └── config.php          ← Database config
│   ├── user-login.php          ← User login
│   ├── admin/                  ← Admin panel
│   ├── doctor/                 ← Doctor panel
│   └── ...
└── assets/
    ├── js/
    │   ├── chatbot.js          ← AI Chatbot (NEW)
    │   └── ...
    ├── css/
    │   └── style.css
    └── ...
```

---

## 🔑 Default Login Credentials

### Users:

| Module | Username | Password | Role          |
| ------ | -------- | -------- | ------------- |
| User   | Patient  | 123456   | Patient       |
| Admin  | admin    | 123456   | Administrator |
| Doctor | doctor   | 123456   | Doctor        |

_These are default test accounts. Change them in production!_

---

## 🚀 Additional Features

### AI Chatbot (NEW):

- ✅ Integrated in homepage
- ✅ Blue "M" button (bottom-right)
- ✅ Click to open chat
- ✅ Ask about: services, appointments, contact, etc.
- ✅ Works offline, no external dependencies

### Contact Form:

- ✅ Available at: `http://localhost/hospital/Contact.html`
- ✅ Sends messages to Google Sheet
- ✅ Shows success message

### Responsive Design:

- ✅ Works on desktop (Chrome, Firefox, Safari, Edge)
- ✅ Works on tablet (iPad, Android tablets)
- ✅ Works on mobile (iOS, Android phones)

---

## 📊 System Architecture

```
Browser
   ↓
Hospital Website (hospital/)
   ├── Frontend (index.php, Contact.html)
   ├── User Module (user-login.php)
   ├── Admin Module (admin/)
   └── Doctor Module (doctor/)
   ↓
PHP (Server-side)
   ├── index.php
   ├── include/config.php
   └── Other PHP files
   ↓
MySQL Database
   └── hms (database)
       ├── users
       ├── doctors
       ├── appointments
       └── Other tables
```

---

## 🎓 Next Steps

### After Setup:

1. **Explore the System:**

   - Visit homepage
   - Test each module (User, Admin, Doctor)
   - Try the AI chatbot
   - Fill out contact form

2. **Customize:**

   - Change admin credentials
   - Update hospital information
   - Customize chatbot responses
   - Add your logo/branding

3. **Testing:**

   - Book appointments
   - View medical history
   - Manage appointments (admin)
   - View patient records (doctor)

4. **Production (When Ready):**
   - Get a domain name
   - Get web hosting
   - Upload files to hosting server
   - Update database credentials
   - Configure email notifications

---

## 💡 Tips & Best Practices

### Security:

- [ ] Change default passwords immediately
- [ ] Never expose database credentials
- [ ] Keep database backups
- [ ] Update PHP/MySQL regularly

### Performance:

- [ ] Optimize images
- [ ] Enable caching
- [ ] Monitor database queries
- [ ] Regular backups

### Maintenance:

- [ ] Keep error logs
- [ ] Monitor user feedback
- [ ] Regular security updates
- [ ] Database optimization

---

## 📞 Getting Help

### Common Resources:

- **XAMPP Documentation:** https://www.apachefriends.org/
- **PHP Manual:** https://www.php.net/manual/
- **MySQL Documentation:** https://dev.mysql.com/doc/
- **Project README:** `README.md` in project root

### Project Files:

- **Detailed Setup:** `CHATBOT_COMPLETE_SUMMARY.md`
- **Quick Reference:** `CHATBOT_QUICKSTART.md`
- **Documentation Index:** `DOCUMENTATION_INDEX.md`

---

## ✨ You're Ready!

```
✅ Server installed
✅ Database created
✅ Files copied
✅ SQL imported
✅ Application ready

🎉 Your Hospital Management System is now live!
```

**Open:** `http://localhost/hospital/`

---

**Need more help?** Check the documentation files or review this guide again!

Happy coding! 🚀
