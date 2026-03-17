# 🔐 Hospital Management System - Login Credentials

## Quick Access

### 🛡️ Admin Panel
```
Login URL: http://localhost/hospital/hms/admin/
Username:  admin
Password:  Test@12345
```

### 👨‍⚕️ Doctor Panel
```
Login URL: http://localhost/hospital/hms/doctor/
```

#### Doctor Account 1
```
Email:     anujk123@test.com
Password:  Test@12345
Name:      Anuj Kumar
Specialty: ENT
Contact:   142536250
```

#### Doctor Account 2
```
Email:     charudua12@test.com
Password:  Test@12345
Name:      Charu Dua
Specialty: Endocrinologists
Contact:   1231231230
```

### 👥 Patient Panel
```
Login URL: http://localhost/hospital/hms/user-login.php
Username:  Patient
Password:  123456
```

---

## Testing Steps

1. **Start your local server** (XAMPP, WAMP, or LAMP)
2. **Import the database** - Run `SQL File/hms.sql` in PHPMyAdmin
3. **Visit the login pages** using the URLs above
4. **Use the credentials** provided in each section

---

## Credential Details Summary

| User Type | Email/Username | Password  | Status |
|-----------|----------------|-----------|--------|
| Admin | admin | Test@12345 | ✅ Active |
| Doctor 1 | anujk123@test.com | Test@12345 | ✅ Active |
| Doctor 2 | charudua12@test.com | Test@12345 | ✅ Active |
| Patient | Patient | 123456 | ✅ Active |

---

## Database Information

- **Database Name:** `hms`
- **Tables with Credentials:**
  - `admin` - Admin credentials
  - `doctors` - Doctor credentials
  - `users` - Patient credentials
  - `registration` - Patient registration data

---

## Notes

- All credentials are extracted from the `hms.sql` database file
- Passwords for doctors are hashed in the database as: `f925916e2754e5e03f75dd58a5733251`
- These are pre-populated test accounts in the system
- You can create additional accounts through the registration/admin panel as needed

---

**Last Updated:** March 16, 2026
**System:** Hospital Management System (Care & Cure)
