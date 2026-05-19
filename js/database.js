// =====================================================
// מערכת הניהול של בסיס הנתונים
// businessNumber = PRIMARY KEY של BUSINESSES
// =====================================================

class Database {
    constructor() {
        this.initializeDatabase();
    }

    initializeDatabase() {
        if (!localStorage.getItem('database_initialized_v3')) {
            // בעלי עסקים
            this.businessOwners = [
                { ownerID: 1, fullName: 'דוד כהן',  email: 'david@photography.co.il', phone: '0501234567', password: 'pass123' },
                { ownerID: 2, fullName: 'ליאור אלון', email: 'lior@beauty.co.il',      phone: '0502345678', password: 'pass456' },
                { ownerID: 3, fullName: 'נועה שמיר', email: 'noa@wellness.co.il',     phone: '0503456789', password: 'pass789' },
                { ownerID: 4, fullName: 'יוסי לוי',  email: 'yosi@clinic.co.il',      phone: '0504567890', password: 'passabc' }
            ];

            // עסקים — businessNumber הוא המפתח הראשי (PK)
            this.businesses = [
                {
                    businessNumber: '123456789',      // ← PK (מפתח ראשי)
                    ownerID: 1,
                    businessName: 'סטודיו צילום פלוס',
                    location: 'תל אביב, רחוב בן יהודה 50',
                    description: 'סטודיו צילום מקצועי לאירועים, בתי עסק ופורטרטים',
                    phone: '0503333333',
                    email: 'info@photography.co.il',
                    publicBookingSlug: 'studio-plus'
                },
                {
                    businessNumber: '987654321',
                    ownerID: 2,
                    businessName: 'סלון יופי מאיה',
                    location: 'ירושלים, רחוב יפו 100',
                    description: 'סלון יופי יוקרתי עם שירותי שיער, ציפורניים ואיפור',
                    phone: '0504444444',
                    email: 'info@beauty.co.il',
                    publicBookingSlug: 'maya-beauty'
                },
                {
                    businessNumber: '555555555',
                    ownerID: 3,
                    businessName: 'מרכז רווחה ועיסוי',
                    location: 'חיפה, רחוב הנמל 22',
                    description: 'טיפולי עיסוי, ספא ורפלקסולוגיה',
                    phone: '0505555555',
                    email: 'info@wellness.co.il',
                    publicBookingSlug: 'wellness-center'
                },
                {
                    businessNumber: '111222333',
                    ownerID: 4,
                    businessName: 'קליניקת ד"ר לוי',
                    location: 'רעננה, רחוב אחוזה 15',
                    description: 'קליניקה פרטית לייעוץ ורפואה משלימה',
                    phone: '0506666666',
                    email: 'info@clinic.co.il',
                    publicBookingSlug: 'dr-levi-clinic'
                }
            ];

            // קטגוריות
            this.categories = [
                { categoryID: 1,  categoryName: 'צילום',               emoji: '📸' },
                { categoryID: 2,  categoryName: 'סלון יופי',           emoji: '💅' },
                { categoryID: 3,  categoryName: 'מספרה',               emoji: '✂️' },
                { categoryID: 4,  categoryName: 'קליניקה',             emoji: '🏥' },
                { categoryID: 5,  categoryName: 'ייעוץ',               emoji: '💼' },
                { categoryID: 6,  categoryName: 'מורה פרטי',           emoji: '📚' },
                { categoryID: 7,  categoryName: 'מאמן כושר',           emoji: '💪' },
                { categoryID: 8,  categoryName: 'איפור',               emoji: '💄' },
                { categoryID: 9,  categoryName: 'טכנאית ציפורניים',    emoji: '💅' },
                { categoryID: 10, categoryName: 'מארגן אירועים',       emoji: '🎉' },
                { categoryID: 11, categoryName: 'רופא שיניים',         emoji: '🦷' },
                { categoryID: 12, categoryName: 'מטפל',                emoji: '🧠' },
                { categoryID: 13, categoryName: 'עיסוי',               emoji: '🧖' },
                { categoryID: 14, categoryName: 'שטיפת רכב',           emoji: '🚗' },
                { categoryID: 15, categoryName: 'טיפוח חיות מחמד',     emoji: '🐾' },
                { categoryID: 16, categoryName: 'אחר',                 emoji: '✨' }
            ];

            // קישור עסקים לקטגוריות (N:M) — FK: businessNumber (PK של BUSINESSES)
            this.businessCategoryLinks = [
                { businessCategoryLinkID: 1, businessNumber: '123456789', categoryID: 1  },
                { businessCategoryLinkID: 2, businessNumber: '123456789', categoryID: 10 },
                { businessCategoryLinkID: 3, businessNumber: '987654321', categoryID: 2  },
                { businessCategoryLinkID: 4, businessNumber: '987654321', categoryID: 3  },
                { businessCategoryLinkID: 5, businessNumber: '987654321', categoryID: 8  },
                { businessCategoryLinkID: 6, businessNumber: '555555555', categoryID: 13 },
                { businessCategoryLinkID: 7, businessNumber: '555555555', categoryID: 12 },
                { businessCategoryLinkID: 8, businessNumber: '111222333', categoryID: 4  },
                { businessCategoryLinkID: 9, businessNumber: '111222333', categoryID: 5  }
            ];

            // שירותים — FK: businessNumber (PK של BUSINESSES)
            this.services = [
                { serviceID: 1, businessNumber: '123456789', serviceName: 'צילום אירוע',    description: 'צילום מקצועי לאירועים כולל עריכה ואלבום דיגיטלי', duration: 480, price: 2500 },
                { serviceID: 2, businessNumber: '123456789', serviceName: 'ישיבת פורטרט',  description: 'ישיבה בסטודיו עם תאורה מקצועית ועריכה של 10 תמונות',    duration: 60,  price: 350  },
                { serviceID: 3, businessNumber: '987654321', serviceName: 'תספורת ועיצוב', description: 'תספורת מקצועית עם עיצוב ושטיפה',                           duration: 60,  price: 220  },
                { serviceID: 4, businessNumber: '987654321', serviceName: 'טיפול ציפורניים',description: 'מניקור + ג׳ל צבע לפי בחירה',                               duration: 90,  price: 180  },
                { serviceID: 5, businessNumber: '555555555', serviceName: 'עיסוי שוודי',   description: 'עיסוי גוף מלא, 60 דקות טיפול מרגיע',                       duration: 60,  price: 380  },
                { serviceID: 6, businessNumber: '111222333', serviceName: 'ייעוץ ראשוני',  description: 'פגישת ייעוץ ראשונית עם בדיקה מקיפה',                        duration: 45,  price: 350  }
            ];

            // זמינות — FK: businessNumber
            this.availability = [
                { availabilityID: 1, businessNumber: '123456789', dayOfWeek: 'ראשון',  startTime: '09:00', endTime: '18:00' },
                { availabilityID: 2, businessNumber: '123456789', dayOfWeek: 'שני',    startTime: '09:00', endTime: '18:00' },
                { availabilityID: 3, businessNumber: '987654321', dayOfWeek: 'ראשון',  startTime: '10:00', endTime: '20:00' },
                { availabilityID: 4, businessNumber: '987654321', dayOfWeek: 'שלישי',  startTime: '10:00', endTime: '20:00' },
                { availabilityID: 5, businessNumber: '555555555', dayOfWeek: 'שני',    startTime: '08:00', endTime: '19:00' },
                { availabilityID: 6, businessNumber: '111222333', dayOfWeek: 'רביעי',  startTime: '09:00', endTime: '17:00' }
            ];

            // לקוחות
            this.customers = [
                { customerID: 1, firstName: 'מירה',  lastName: 'גרנט', email: 'mira@email.com',  phone: '0505555555' },
                { customerID: 2, firstName: 'אבי',   lastName: 'כהן',  email: 'avi@email.com',   phone: '0506666666' },
                { customerID: 3, firstName: 'שירה',  lastName: 'לוי',  email: 'shira@email.com', phone: '0507777777' }
            ];

            // הזמנות
            this.appointments = [
                { appointmentID: 1, customerID: 1, serviceID: 1, appointmentDate: '2026-06-15', appointmentTime: '14:00', status: 'confirmed' },
                { appointmentID: 2, customerID: 2, serviceID: 3, appointmentDate: '2026-06-18', appointmentTime: '11:00', status: 'pending'   },
                { appointmentID: 3, customerID: 3, serviceID: 5, appointmentDate: '2026-06-20', appointmentTime: '16:00', status: 'confirmed' }
            ];

            this.saveToLocalStorage();
            localStorage.setItem('database_initialized_v3', 'true');
        } else {
            this.loadFromLocalStorage();
        }
    }

    saveToLocalStorage() {
        localStorage.setItem('businessOwners',        JSON.stringify(this.businessOwners));
        localStorage.setItem('businesses',            JSON.stringify(this.businesses));
        localStorage.setItem('categories',            JSON.stringify(this.categories));
        localStorage.setItem('businessCategoryLinks', JSON.stringify(this.businessCategoryLinks));
        localStorage.setItem('services',              JSON.stringify(this.services));
        localStorage.setItem('availability',          JSON.stringify(this.availability));
        localStorage.setItem('customers',             JSON.stringify(this.customers));
        localStorage.setItem('appointments',          JSON.stringify(this.appointments));
    }

    loadFromLocalStorage() {
        this.businessOwners        = JSON.parse(localStorage.getItem('businessOwners'))        || [];
        this.businesses            = JSON.parse(localStorage.getItem('businesses'))            || [];
        this.categories            = JSON.parse(localStorage.getItem('categories'))            || [];
        this.businessCategoryLinks = JSON.parse(localStorage.getItem('businessCategoryLinks')) || [];
        this.services              = JSON.parse(localStorage.getItem('services'))              || [];
        this.availability          = JSON.parse(localStorage.getItem('availability'))          || [];
        this.customers             = JSON.parse(localStorage.getItem('customers'))             || [];
        this.appointments          = JSON.parse(localStorage.getItem('appointments'))          || [];
    }

    // ========================
    // BUSINESS OWNER OPERATIONS
    // ========================
    addBusinessOwner(fullName, email, phone, password) {
        const newOwner = {
            ownerID: Math.max(...this.businessOwners.map(o => o.ownerID), 0) + 1,
            fullName, email, phone, password
        };
        this.businessOwners.push(newOwner);
        this.saveToLocalStorage();
        return newOwner;
    }

    // ========================
    // BUSINESS OPERATIONS
    // businessNumber is PK — no auto-generated ID
    // ========================
    addBusiness(ownerID, businessName, businessNumber, location, description, phone, email) {
        if (this.businesses.find(b => b.businessNumber === businessNumber)) {
            throw new Error('מספר העסק כבר קיים במערכת');
        }
        const newBusiness = {
            businessNumber,   // ← PRIMARY KEY
            ownerID,
            businessName,
            location,
            description,
            phone,
            email,
            publicBookingSlug: businessName
                .replace(/[^֐-׿\w\s]/g, '')
                .trim()
                .replace(/\s+/g, '-')
                .toLowerCase() || businessNumber
        };
        this.businesses.push(newBusiness);
        this.saveToLocalStorage();
        return newBusiness;
    }

    getBusinessesByOwner(ownerID) {
        return this.businesses.filter(b => b.ownerID === ownerID);
    }

    updateBusiness(businessNumber, updates) {
        const index = this.businesses.findIndex(b => b.businessNumber === businessNumber);
        if (index !== -1) {
            this.businesses[index] = { ...this.businesses[index], ...updates };
            this.saveToLocalStorage();
            return this.businesses[index];
        }
        return null;
    }

    // ========================
    // SERVICE OPERATIONS
    // ========================
    addService(businessNumber, serviceName, description, duration, price) {
        const newService = {
            serviceID: Math.max(...this.services.map(s => s.serviceID), 0) + 1,
            businessNumber,   // ← FK → BUSINESSES.businessNumber
            serviceName, description, duration, price
        };
        this.services.push(newService);
        this.saveToLocalStorage();
        return newService;
    }

    getServicesByBusiness(businessNumber) {
        return this.services.filter(s => s.businessNumber === businessNumber);
    }

    updateService(serviceID, updates) {
        const index = this.services.findIndex(s => s.serviceID === serviceID);
        if (index !== -1) {
            this.services[index] = { ...this.services[index], ...updates };
            this.saveToLocalStorage();
            return this.services[index];
        }
        return null;
    }

    deleteService(serviceID) {
        this.services = this.services.filter(s => s.serviceID !== serviceID);
        this.saveToLocalStorage();
    }

    // ========================
    // CUSTOMER OPERATIONS
    // ========================
    addCustomer(firstName, lastName, email, phone) {
        const newCustomer = {
            customerID: Math.max(...this.customers.map(c => c.customerID), 0) + 1,
            firstName, lastName, email, phone
        };
        this.customers.push(newCustomer);
        this.saveToLocalStorage();
        return newCustomer;
    }

    getCustomerByEmail(email) {
        return this.customers.find(c => c.email === email);
    }

    // ========================
    // APPOINTMENT OPERATIONS
    // ========================

    // בדיקת חפיפת הזמנות לאותו עסק, תאריך ושעה
    isTimeSlotBooked(businessNumber, appointmentDate, appointmentTime) {
        const businessServiceIDs = this.services
            .filter(s => s.businessNumber === businessNumber)
            .map(s => s.serviceID);

        return this.appointments.some(a =>
            businessServiceIDs.includes(a.serviceID) &&
            a.appointmentDate  === appointmentDate   &&
            a.appointmentTime  === appointmentTime   &&
            a.status           !== 'cancelled'
        );
    }

    addAppointment(customerID, serviceID, appointmentDate, appointmentTime) {
        // Find the business for this service
        const service = this.services.find(s => s.serviceID === serviceID);
        if (service && this.isTimeSlotBooked(service.businessNumber, appointmentDate, appointmentTime)) {
            throw new Error('השעה הזו כבר תפוסה, נא לבחור שעה אחרת');
        }

        const newAppointment = {
            appointmentID: Math.max(...this.appointments.map(a => a.appointmentID), 0) + 1,
            customerID, serviceID, appointmentDate, appointmentTime,
            status: 'pending'
        };
        this.appointments.push(newAppointment);
        this.saveToLocalStorage();
        return newAppointment;
    }

    getAppointmentsByService(serviceID) {
        return this.appointments.filter(a => a.serviceID === serviceID);
    }

    getAppointmentsByBusiness(businessNumber) {
        const serviceIDs = this.services
            .filter(s => s.businessNumber === businessNumber)
            .map(s => s.serviceID);
        return this.appointments.filter(a => serviceIDs.includes(a.serviceID));
    }

    updateAppointmentStatus(appointmentID, status) {
        const index = this.appointments.findIndex(a => a.appointmentID === appointmentID);
        if (index !== -1) {
            this.appointments[index].status = status;
            this.saveToLocalStorage();
            return this.appointments[index];
        }
        return null;
    }

    // ========================
    // CATEGORY OPERATIONS
    // ========================
    addCategory(categoryName, emoji = '✨') {
        const newCat = {
            categoryID: Math.max(...this.categories.map(c => c.categoryID), 0) + 1,
            categoryName, emoji
        };
        this.categories.push(newCat);
        this.saveToLocalStorage();
        return newCat;
    }

    addCategoryToBusinesses(businessNumber, categoryID) {
        const exists = this.businessCategoryLinks.find(
            l => l.businessNumber === businessNumber && l.categoryID === categoryID
        );
        if (exists) return exists;

        const newLink = {
            businessCategoryLinkID: Math.max(...this.businessCategoryLinks.map(l => l.businessCategoryLinkID), 0) + 1,
            businessNumber,   // ← FK → BUSINESSES.businessNumber
            categoryID        // ← FK → BUSINESSCATEGORY.categoryID
        };
        this.businessCategoryLinks.push(newLink);
        this.saveToLocalStorage();
        return newLink;
    }

    getCategoriesForBusiness(businessNumber) {
        const links = this.businessCategoryLinks.filter(l => l.businessNumber === businessNumber);
        return links
            .map(link => this.categories.find(c => c.categoryID === link.categoryID))
            .filter(Boolean);
    }

    // ========================
    // AVAILABILITY OPERATIONS
    // ========================
    addAvailability(businessNumber, dayOfWeek, startTime, endTime) {
        const newAvailability = {
            availabilityID: Math.max(...this.availability.map(a => a.availabilityID), 0) + 1,
            businessNumber, dayOfWeek, startTime, endTime
        };
        this.availability.push(newAvailability);
        this.saveToLocalStorage();
        return newAvailability;
    }

    getAvailabilityByBusiness(businessNumber) {
        return this.availability.filter(a => a.businessNumber === businessNumber);
    }

    // ========================
    // REPORTING & STATISTICS
    // ========================
    getBusinessStatistics(businessNumber) {
        const business     = this.businesses.find(b => b.businessNumber === businessNumber);
        const services     = this.getServicesByBusiness(businessNumber);
        const appointments = this.getAppointmentsByBusiness(businessNumber);
        const categories   = this.getCategoriesForBusiness(businessNumber);

        return {
            businessName:          business?.businessName,
            totalServices:         services.length,
            totalAppointments:     appointments.length,
            confirmedAppointments: appointments.filter(a => a.status === 'confirmed').length,
            categories:            categories.map(c => c.categoryName).join(', ')
        };
    }
}

const db = new Database();
