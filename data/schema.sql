-- =====================================================
-- פרויקט: מערכת הזמנות לעסקים
-- תיעוד: בסיס נתונים למערכת הזמנות עם ניהול עסקים
-- קורס: ניהול מסדי נתונים
-- =====================================================

-- =====================================================
-- 1. טבלת בעלי עסקים (BUSINESSOWNER)
-- =====================================================
CREATE TABLE IF NOT EXISTS BUSINESSOWNER (
    ownerID INTEGER PRIMARY KEY AUTOINCREMENT,
    fullName TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT NOT NULL,
    password TEXT NOT NULL,
    createdDate DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- 2. טבלת עסקים (BUSINESSES)
-- קשר 1:N עם BUSINESSOWNER - בעלי עסקים יכולים להחזיק עסקים רבים
-- =====================================================
CREATE TABLE IF NOT EXISTS BUSINESSES (
    businessID INTEGER PRIMARY KEY AUTOINCREMENT,
    ownerID INTEGER NOT NULL,
    businessName TEXT NOT NULL,
    businessNumber TEXT UNIQUE NOT NULL,
    location TEXT NOT NULL,
    description TEXT,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    createdDate DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ownerID) REFERENCES BUSINESSOWNER(ownerID)
);

-- =====================================================
-- 3. טבלת קטגוריות עסקים (BUSINESSCATEGORY)
-- דוגמאות: צילום, סלון יופי, קליניקה, ייעוץ וכו'
-- =====================================================
CREATE TABLE IF NOT EXISTS BUSINESSCATEGORY (
    categoryID INTEGER PRIMARY KEY AUTOINCREMENT,
    categoryName TEXT UNIQUE NOT NULL,
    description TEXT,
    createdDate DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- 4. טבלת חיבור: עסקים ↔ קטגוריות (קשר N:M)
-- BUSINESSCATEGORYLINK - טבלת ביניים (Junction Table)
-- עסק אחד יכול להיות בקטגוריות רבות
-- קטגוריה אחת יכולה לכלול עסקים רבים
-- =====================================================
CREATE TABLE IF NOT EXISTS BUSINESSCATEGORYLINK (
    businessCategoryLinkID INTEGER PRIMARY KEY AUTOINCREMENT,
    businessID INTEGER NOT NULL,
    categoryID INTEGER NOT NULL,
    FOREIGN KEY (businessID) REFERENCES BUSINESSES(businessID),
    FOREIGN KEY (categoryID) REFERENCES BUSINESSCATEGORY(categoryID),
    UNIQUE(businessID, categoryID)
);

-- =====================================================
-- 5. טבלת שירותים (SERVICES)
-- קשר 1:N עם BUSINESSES - עסק אחד מציע שירותים רבים
-- =====================================================
CREATE TABLE IF NOT EXISTS SERVICES (
    serviceID INTEGER PRIMARY KEY AUTOINCREMENT,
    businessID INTEGER NOT NULL,
    serviceName TEXT NOT NULL,
    description TEXT,
    duration INTEGER NOT NULL,
    price REAL NOT NULL,
    createdDate DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (businessID) REFERENCES BUSINESSES(businessID)
);

-- =====================================================
-- 6. טבלת זמינות (AVAILABILITY)
-- קשר 1:N עם BUSINESSES - עסק אחד יכול להיות זמין בזמנים רבים
-- =====================================================
CREATE TABLE IF NOT EXISTS AVAILABILITY (
    availabilityID INTEGER PRIMARY KEY AUTOINCREMENT,
    businessID INTEGER NOT NULL,
    dayOfWeek TEXT NOT NULL,
    startTime TEXT NOT NULL,
    endTime TEXT NOT NULL,
    FOREIGN KEY (businessID) REFERENCES BUSINESSES(businessID)
);

-- =====================================================
-- 7. טבלת לקוחות (CUSTOMERS)
-- =====================================================
CREATE TABLE IF NOT EXISTS CUSTOMERS (
    customerID INTEGER PRIMARY KEY AUTOINCREMENT,
    firstName TEXT NOT NULL,
    lastName TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    createdDate DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- 8. טבלת הזמנות (APPOINTMENTS)
-- קשר 1:N עם CUSTOMERS - לקוח אחד יכול לעשות הזמנות רבות
-- קשר 1:N עם SERVICES - שירות אחד יכול להיות מוזמן הרבה פעמים
-- =====================================================
CREATE TABLE IF NOT EXISTS APPOINTMENTS (
    appointmentID INTEGER PRIMARY KEY AUTOINCREMENT,
    customerID INTEGER NOT NULL,
    serviceID INTEGER NOT NULL,
    appointmentDate DATE NOT NULL,
    appointmentTime TEXT NOT NULL,
    status TEXT DEFAULT 'pending',
    bookingDate DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customerID) REFERENCES CUSTOMERS(customerID),
    FOREIGN KEY (serviceID) REFERENCES SERVICES(serviceID)
);

-- =====================================================
-- אינדקסים לביצועים טובים
-- =====================================================
CREATE INDEX idx_businesses_owner ON BUSINESSES(ownerID);
CREATE INDEX idx_services_business ON SERVICES(businessID);
CREATE INDEX idx_availability_business ON AVAILABILITY(businessID);
CREATE INDEX idx_appointments_customer ON APPOINTMENTS(customerID);
CREATE INDEX idx_appointments_service ON APPOINTMENTS(serviceID);
CREATE INDEX idx_businesscategorylink_business ON BUSINESSCATEGORYLINK(businessID);
CREATE INDEX idx_businesscategorylink_category ON BUSINESSCATEGORYLINK(categoryID);

-- =====================================================
-- קטגוריות ברירת מחדל
-- =====================================================
INSERT OR IGNORE INTO BUSINESSCATEGORY (categoryID, categoryName, description) VALUES
(1, 'צילום', 'חברות צילום וסטודיו'),
(2, 'סלון יופי', 'עיסוי, כוח, מניקור וכו\''),
(3, 'קליניקה', 'מרפאות והנחיות רפואיות'),
(4, 'ייעוץ', 'שירותי ייעוץ כלליים'),
(5, 'כושר וספורט', 'חדרי כושר ומחנות אימון'),
(6, 'חינוך', 'שיעורים פרטיים וקורסים'),
(7, 'טיפול נפשי', 'טיפול פסיכולוגי וקוגניטיבי'),
(8, 'שיניים', 'קליניקות שיניים'),
(9, 'אחר', 'קטגוריה כללית אחרת');
