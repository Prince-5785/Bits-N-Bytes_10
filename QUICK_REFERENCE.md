# 🚀 LOCALHOST SETUP - QUICK REFERENCE CARD

## In 5 Minutes: Get Hospital Management System Running

### Prerequisites (Install First)

- [ ] XAMPP / WAMP / LAMP
- [ ] Web Browser (Chrome, Firefox, etc.)

---

## QUICK SETUP (Copy-Paste Ready)

### For XAMPP (Mac):

**Step 1: Copy hospital folder**

```bash
cp -r /Users/princegupta/Bits-N-Bytes_10/Hospital-Management-System-PHP/hospital \
    /Applications/XAMPP/htdocs/
```

**Step 2: Start servers**

```bash
sudo /Applications/XAMPP/bin/apache_ctl start
sudo /Applications/XAMPP/bin/mysql_ctl start
```

**Step 3: Create database**

- Open: `http://localhost/phpmyadmin/`
- Click: "+ New"
- Type: `hms`
- Click: "Create"

**Step 4: Import database**

- Click on `hms` database
- Click: "Import"
- Choose: `Hospital-Management-System-PHP/SQL File/hms.sql`
- Click: "Import"

**Step 5: Run application**

- Open: `http://localhost/hospital/`

---

## URLS TO TEST

### Frontend:

```
http://localhost/hospital/          ← Main homepage
http://localhost/hospital/Contact.html  ← Contact page
```

### User Panel:

```
http://localhost/hospital/hms/user-login.php
Username: Patient
Password: 123456
```

### Admin Panel:

```
http://localhost/hospital/hms/admin/
Username: admin
Password: 123456
```

### Doctor Panel:

```
http://localhost/hospital/hms/doctor/
Username: doctor
Password: 123456
```

### Database:

```
http://localhost/phpmyadmin/        ← Database management
```

---

## EXPECTED FEATURES

✅ **Homepage Features:**

- Hospital logo and navigation
- Services section
- Doctor profiles
- Blue AI Chatbot button (bottom-right)
- Contact information
- Book appointment button

✅ **AI Chatbot Features:**

- Click blue "M" button to open
- Chat with AI assistant
- Ask about: services, appointments, contact, doctors
- Works offline, instant response

✅ **User Module:**

- Register / Login
- View appointments
- Medical history
- Edit profile

✅ **Admin Module:**

- Manage users
- Manage doctors
- View appointments
- System settings

✅ **Doctor Module:**

- View appointments
- Manage patient records
- Update availability

---

## TROUBLESHOOTING

| Problem                          | Solution                                                                                                   |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| **"Cannot connect to database"** | 1. Check MySQL running<br>2. Verify `hms` database exists<br>3. Check config.php credentials               |
| **"404 Not Found"**              | 1. Verify hospital folder in htdocs<br>2. Check folder name is `hospital` (lowercase)<br>3. Restart Apache |
| **"No CSS/styling"**             | 1. Hard refresh (Ctrl+Shift+R)<br>2. Check Assets folder exists<br>3. Check file permissions               |
| **"Chatbot not showing"**        | 1. Clear cache (Ctrl+Shift+Delete)<br>2. Check chatbot.js exists<br>3. Open F12 console for errors         |
| **"MySQL won't start"**          | 1. Check no other MySQL running<br>2. Restart computer<br>3. Reinstall MySQL                               |

---

## FOLDER STRUCTURE (Should Look Like This)

```
/Applications/XAMPP/htdocs/hospital/
├── index.php
├── Contact.html
├── style.css
├── hms/
│   ├── include/config.php
│   ├── user-login.php
│   ├── admin/
│   └── doctor/
└── assets/
    ├── js/
    │   ├── chatbot.js
    │   └── ...
    ├── css/
    └── images/
```

---

## DATABASE INFO

**Database Name:** `hms`

**Tables Created:**

- users (patient accounts)
- doctors (doctor information)
- appointments (appointment data)
- admin (admin accounts)
- (and more...)

**Default Credentials:**

```
User:     Patient / 123456
Admin:    admin / 123456
Doctor:   doctor / 123456
```

⚠️ **Change these in production!**

---

## COMMON COMMANDS

### Start Services (XAMPP Mac):

```bash
sudo /Applications/XAMPP/bin/apache_ctl start
sudo /Applications/XAMPP/bin/mysql_ctl start
```

### Stop Services (XAMPP Mac):

```bash
sudo /Applications/XAMPP/bin/apache_ctl stop
sudo /Applications/XAMPP/bin/mysql_ctl stop
```

### Check Apache Status:

```bash
ps aux | grep apache
```

### View Apache Logs:

```bash
tail -f /Applications/XAMPP/logs/apache2.log
```

### Check MySQL Status:

```bash
ps aux | grep mysql
```

---

## FILE PATHS

**Your Project Location:**

```
/Users/princegupta/Bits-N-Bytes_10/
```

**Hospital Folder:**

```
Hospital-Management-System-PHP/hospital/
```

**XAMPP htdocs:**

```
/Applications/XAMPP/htdocs/
```

**SQL File:**

```
Hospital-Management-System-PHP/SQL File/hms.sql
```

---

## KEY FILES

| File                     | Purpose          |
| ------------------------ | ---------------- |
| `index.php`              | Homepage         |
| `Contact.html`           | Contact form     |
| `style.css`              | Main styling     |
| `hms/include/config.php` | Database config  |
| `hms/user-login.php`     | Patient login    |
| `hms/admin/`             | Admin dashboard  |
| `hms/doctor/`            | Doctor dashboard |
| `assets/js/chatbot.js`   | AI Chatbot       |

---

## CHECKLIST

After setup, verify:

- [ ] Apache running (green in XAMPP)
- [ ] MySQL running (green in XAMPP)
- [ ] Database `hms` created
- [ ] SQL file imported (67 queries)
- [ ] Hospital folder in htdocs
- [ ] Homepage loads: `http://localhost/hospital/`
- [ ] No errors in console (F12)
- [ ] Chatbot button visible
- [ ] User login works
- [ ] Admin login works
- [ ] Doctor login works

✅ **All checked?** You're ready to go! 🎉

---

## NEXT STEPS

1. **Explore:** Visit each module and test features
2. **Customize:** Update hospital info, change passwords
3. **AI Chatbot:** Ask bot questions about services
4. **Test Forms:** Fill out contact form, book appointments
5. **Database:** View tables in PHPMyAdmin

---

## 📚 DOCUMENTATION

For more detailed info, see:

- `LOCALHOST_SETUP_GUIDE.md` - Full setup instructions
- `CHATBOT_QUICKSTART.md` - AI Chatbot guide
- `START_HERE.md` - Project overview
- `README.md` - Original project info

---

## 🎉 WELCOME TO YOUR HOSPITAL MANAGEMENT SYSTEM!

**Now open:** `http://localhost/hospital/`

Enjoy! 🚀
