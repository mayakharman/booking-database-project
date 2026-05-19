# 📅 מערכת הזמנות לעסקים
## Database Management Course Project - University Project

---

## 🎯 סקירת הפרויקט

**מערכת הזמנות לעסקים** היא פלטפורמה מקוונת המאפשרת לבעלי עסקים (צלמים, סלונים, קליניקות וכו') להציע שירותים ללקוחות להזמנת תורים.

הפרויקט משלב את כל הקונספטים של קורס **ניהול מסדי נתונים**:
- ✅ ישויות (Entities)
- ✅ תכונות (Attributes)
- ✅ מפתחות (Keys)
- ✅ קשרים (Relationships)
- ✅ קורדינליות (Cardinality)
- ✅ טבלאות ביניים (Junction Tables)
- ✅ תרשים ERD
- ✅ SQL DDL

---

## 📁 מבנה הפרויקט

```
booking-database-project/
├── index.html                      # דף הבית - סקירת המערכת
├── css/
│   └── style.css                   # עיצוב RTL עברית
├── js/
│   └── database.js                 # מחלקת Database וניהול נתונים
├── pages/
│   ├── business-registration.html   # הרשמת עסקים חדשים
│   ├── business-dashboard.html      # לוח מחוונים לבעלי עסקים
│   ├── services-management.html     # ניהול שירותים
│   ├── booking-form.html           # הזמנת תורים (לקוחות)
│   ├── appointments-dashboard.html  # לוח הזמנות כללי
│   ├── database-design.html        # עיצוב מסד הנתונים
│   ├── erd-diagram.html            # תרשים ER
│   └── sql-statements.html         # דעות SQL
├── data/
│   └── schema.sql                  # SQL schema
└── assets/
    └── (עתידי - תמונות וקבצים נוספים)
```

---

## 🗄️ ישויות בסיס הנתונים

### 1. BUSINESSOWNER (בעלי עסקים)
- **Primary Key:** ownerID
- **תכונות:** fullName, email, phone, password

### 2. BUSINESSES (עסקים)
- **Primary Key:** businessID
- **Foreign Key:** ownerID (1:N עם BUSINESSOWNER)
- **תכונות:** businessName, businessNumber, location, phone, email

### 3. BUSINESSCATEGORY (קטגוריות)
- **Primary Key:** categoryID
- **תכונות:** categoryName, description

### 4. BUSINESSCATEGORYLINK ⭐ (טבלת ביניים - N:M)
- **Primary Key:** businessCategoryLinkID
- **Foreign Keys:** businessID, categoryID
- **יחס:** עסק ↔ קטגוריות (רבים-לרבים)

### 5. SERVICES (שירותים)
- **Primary Key:** serviceID
- **Foreign Key:** businessID (1:N עם BUSINESSES)
- **תכונות:** serviceName, duration, price

### 6. AVAILABILITY (זמינות)
- **Primary Key:** availabilityID
- **Foreign Key:** businessID (1:N עם BUSINESSES)
- **תכונות:** dayOfWeek, startTime, endTime

### 7. CUSTOMERS (לקוחות)
- **Primary Key:** customerID
- **תכונות:** firstName, lastName, email, phone

### 8. APPOINTMENTS (הזמנות)
- **Primary Key:** appointmentID
- **Foreign Keys:** customerID, serviceID (1:N עם שתיהן)
- **תכונות:** appointmentDate, appointmentTime, status

---

## 🔗 קשרים בטבלאות

| מטבלה | לטבלה | קורדינליות | שם הקשר |
|------|------|-----------|---------|
| BUSINESSOWNER | BUSINESSES | 1:N | OWNS |
| BUSINESSES | SERVICES | 1:N | OFFERS |
| BUSINESSES | AVAILABILITY | 1:N | HAS |
| BUSINESSES ↔ BUSINESSCATEGORY | BUSINESSCATEGORYLINK | N:M | BELONGS_TO |
| CUSTOMERS | APPOINTMENTS | 1:N | MAKES |
| SERVICES | APPOINTMENTS | 1:N | BOOKED_FOR |

---

## ⭐ טבלת ביניים (Junction Table)

**BUSINESSCATEGORYLINK** היא טבלת ביניים החיונית המחברת בין עסקים וקטגוריות בקשר N:M:

```
עסק אחד ──→ קטגוריות רבות
             (BUSINESSCATEGORYLINK)
קטגוריה אחת ──→ עסקים רבים
```

**דוגמה:**
- סטודיו הצילום של דוד שייך גם לקטגוריית "צילום" וגם לקטגוריית "אירועים"
- בטבלת ביניים יהיו שתי שורות עם businessID זהה וdifferent categoryIDs

---

## 🎨 עמודים בפרויקט

### 🏠 דף הבית (index.html)
- סקירה כללית של המערכת
- תכונות וקונספטים עיקריים
- קישורים לכל השאר

### 👤 הרשמת עסק (business-registration.html)
- **שלב 1:** פרטי בעלי העסק (שם, דוא״ל, טלפון, סיסמה)
- **שלב 2:** פרטי העסק (שם, מספר, כתובת)
- **בחירת קטגוריות:** בחירה מרובה עבור N:M relationship

### 🛠️ ניהול שירותים (services-management.html)
- בחירת עסק
- הוספה, עריכה, מחיקה של שירותים
- הצגת רשימה של שירותים קיימים

### 📅 הזמנת תור (booking-form.html)
- בחירת עסק
- בחירת שירות
- בחירת תאריך ושעה
- הזנת פרטי לקוח
- אישור הזמנה

### 📊 לוח ממשל עסק (business-dashboard.html)
- סטטיסטיקות העסק
- פרטי העסק
- רשימת שירותים
- הזמנות אחרונות
- עדכון סטטוס הזמנות

### 📅 לוח מחוונים הזמנות (appointments-dashboard.html)
- סטטיסטיקות כוללות
- טבלה של כל ההזמנות
- פרטים על כל הזמנה

### 🗂️ עיצוב מסד הנתונים (database-design.html)
- תיאור מפורט של כל ישות
- תכונות וסוגי נתונים
- מפתחות ראשיים וזרים
- קשרים וקורדינליות

### 📊 תרשים ERD (erd-diagram.html)
- ויזואליזציה של מבנה בסיס הנתונים
- תרשים בSVG עם ישויות וקשרים
- הסבר הקורדינליות
- דוגמאות מעולם אמיתי

### 💾 דעות SQL (sql-statements.html)
- דעות CREATE TABLE מלאות
- הסבר כל דעה
- אינדקסים
- דוגמאות שאילתות

---

## 🚀 הפעלת המערכת

### דרך 1: פתיחה ישירה בדפדפן
1. פתח את `index.html` בדפדפן
2. כל הנתונים יאוחסנו בLocal Storage של הדפדפן

### דרך 2: שרת מקומי (עדיף)
```bash
# Python 3
python -m http.server 8000

# או Node.js
npx http-server
```
לאחר מכן, פתח `http://localhost:8000`

---

## 💾 אחסון נתונים

הפרויקט משתמש ב-**localStorage** לאחסון נתונים בדפדפן:
- ✅ אין צורך בשרת backend
- ✅ נתונים נשמרים בין חלון וחלון
- ⚠️ נתונים יישמרו רק בדפדפן וזהה זה

### לשימוש ייצור:
יש להשתמש בשרת backend (Node.js/Express/Python Flask) וב-DBMS כמו PostgreSQL או MySQL.

---

## 📝 דוגמאות בתוך המערכת

נתונים ברירת מחדל:
- **בעל עסק:** דוד כהן (צלם)
- **עסקים:** סטודיו צילום, סלון יופי
- **שירותים:** צילום אירוע, ישיבה, עיסוי, טיפול פנים
- **לקוח:** מירה גרנט
- **הזמנה:** צילום אירוע בתאריך 15/6

---

## 🎓 קונספטים המודגמים

### 1. ישויות (Entities)
- 8 ישויות שונות בסיס הנתונים

### 2. תכונות (Attributes)
- כל ישות בעלת מספר תכונות מתאימות
- סוגי נתונים שונים (TEXT, INTEGER, DATE וכו')

### 3. מפתחות (Keys)
- **Primary Keys:** כל ישות בעלת מפתח ראשי ייחודי
- **Foreign Keys:** קישורים בין ישויות

### 4. קשרים אחד-לרבים (1:N)
- BUSINESSOWNER → BUSINESSES (בעלי עסקים מחזיקים עסקים רבים)
- BUSINESSES → SERVICES (עסק מציע שירותים רבים)
- CUSTOMERS → APPOINTMENTS (לקוח עושה הזמנות רבות)

### 5. קשרים רבים-לרבים (N:M)
- **BUSINESSES ↔ BUSINESSCATEGORY**
- טבלת ביניים: **BUSINESSCATEGORYLINK**
- עסק יכול להיות בקטגוריות מרובות
- קטגוריה יכולה להכיל עסקים מרובים

### 6. קורדינליות (Cardinality)
- תרשים ERD מציג בבירור את היחסים

### 7. טבלאות ביניים (Junction Tables)
- BUSINESSCATEGORYLINK מפתרת את הקשר N:M

### 8. SQL DDL
- דעות CREATE TABLE מלאות עם הגדרות מלאות
- אינדקסים לביצועים
- UNIQUE constraints

---

## 🌍 שימוש בעברית וRTL

- ✅ כל הממשק בעברית
- ✅ כיוון RTL (תמין לשמאל)
- ✅ עיצוב התואם לעברית
- ✅ אייקונים למובילות

---

## 📚 קרדיט והערות

**פרויקט:**  מערכת הזמנות לעסקים  
**קורס:** ניהול מסדי נתונים  
**שנה:** 2024  
**שפה:** עברית  
**טכנולוגיות:** HTML5, CSS3, JavaScript, SQLite

---

## 🔐 הערות אבטחה

⚠️ **חשוב:** הפרויקט זה הוא לצרכי לימוד בלבד. לייצור:
- ✅ השתמש בhashing לסיסמאות
- ✅ אמת input מהצד השרת
- ✅ השתמש בSSL/TLS
- ✅ אחסן sensitive data בצד השרת בלבד

---

## 📞 תמיכה

לשאלות על הפרויקט, פנה למורה/מדריך הקורס.

---

**© 2024 מערכת הזמנות לעסקים | פרויקט קורס ניהול מסדי נתונים**
