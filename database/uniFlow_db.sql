
-- 1. جدول المستخدمين الأساسي (الطلاب، الموظفون، العميد...)
CREATE TABLE users (
    user_id SERIAL PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    username VARCHAR(80) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    email VARCHAR(150) UNIQUE,
    phone VARCHAR(30),
    role VARCHAR(40) NOT NULL CHECK (
        role IN (
            'STUDENT',
            'AFFAIRS_GENERAL',
            'AFFAIRS_PARALLEL',
            'FOLLOW_UP',
            'EXAMS',
            'FINANCE',
            'DEAN',
            'ADMIN'
        )
    ),
    must_change_password BOOLEAN NOT NULL DEFAULT TRUE,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. جدول بيانات الطلاب  
CREATE TABLE students (
    student_id SERIAL PRIMARY KEY,
    user_id INT UNIQUE NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    student_number VARCHAR(50) UNIQUE NOT NULL,
    national_id VARCHAR(50) UNIQUE NOT NULL,
    major VARCHAR(100),
    academic_year INT CHECK (academic_year BETWEEN 1 AND 5),
    enrollment_type VARCHAR(20) NOT NULL CHECK (enrollment_type IN ('GENERAL', 'PARALLEL')),
    enrollment_date DATE
);

-- 3. جدول الفصول الدراسية
CREATE TABLE semesters (
    semester_id SERIAL PRIMARY KEY,
    semester_name VARCHAR(50) NOT NULL CHECK (semester_name IN ('FIRST', 'SECOND')),
    academic_year VARCHAR(20) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    is_current BOOLEAN NOT NULL DEFAULT FALSE,
    CHECK (end_date >= start_date)
);

-- 4. جدول الخدمات الإدارية والأكاديمية
CREATE TABLE services (
    service_id SERIAL PRIMARY KEY,
    service_name VARCHAR(150) NOT NULL,
    description TEXT,
    responsible_role VARCHAR(40) NOT NULL CHECK (
        responsible_role IN (
            'AFFAIRS_GENERAL',
            'AFFAIRS_PARALLEL',
            'FOLLOW_UP',
            'EXAMS',
            'FINANCE',
            'DEAN'         
        )
    )
	,
    processing_days INT NOT NULL CHECK (processing_days > 0),
    requires_financial_check BOOLEAN NOT NULL DEFAULT FALSE,
    is_active BOOLEAN NOT NULL DEFAULT TRUE
);

-- 5. جدول الوثائق / المتطلبات لكل خدمة
CREATE TABLE service_requirements (
    requirement_id SERIAL PRIMARY KEY,
    service_id INT NOT NULL REFERENCES services(service_id) ON DELETE CASCADE,
    document_name VARCHAR(150) NOT NULL,
    is_mandatory BOOLEAN NOT NULL DEFAULT TRUE,
    description TEXT
);

-- 6. جدول الطلبات 
CREATE TABLE requests (
    request_id SERIAL PRIMARY KEY,
    request_number VARCHAR(50) UNIQUE NOT NULL,
    student_id INT NOT NULL REFERENCES students(student_id) ON DELETE RESTRICT,
    service_id INT NOT NULL REFERENCES services(service_id) ON DELETE RESTRICT,
    semester_id INT REFERENCES semesters(semester_id) ON DELETE SET NULL,
    received_by INT REFERENCES users(user_id) ON DELETE SET NULL,
    assigned_to INT REFERENCES users(user_id) ON DELETE SET NULL,
    status VARCHAR(40) NOT NULL DEFAULT 'SENT' CHECK (
        status IN (
            'SENT',
            'UNDER_REVIEW',
            'PENDING_FINANCE',
            'IN_PROGRESS',
            'PENDING_APPROVAL',
            'READY_FOR_PICKUP',
            'COMPLETED',
            'REJECTED'
        )
    ),
    priority VARCHAR(20) NOT NULL DEFAULT 'NORMAL' CHECK (priority IN ('LOW', 'NORMAL', 'HIGH', 'URGENT')),
    student_notes TEXT,
    rejection_reason TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
	received_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. جدول مرفقات الطلب (يخزن مسار الملف والربط مع المتطلب)
CREATE TABLE request_attachments (
    attachment_id SERIAL PRIMARY KEY,
    request_id INT NOT NULL REFERENCES requests(request_id) ON DELETE CASCADE,
    requirement_id INT REFERENCES service_requirements(requirement_id) ON DELETE SET NULL,
    file_name VARCHAR(255) NOT NULL,
    file_path TEXT NOT NULL,
    uploaded_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    is_verified BOOLEAN NOT NULL DEFAULT FALSE,
    verified_by INT REFERENCES users(user_id) ON DELETE SET NULL,
    verification_notes TEXT
);

-- 8. جدول سجل حالة الطلب والموافقات 

CREATE TABLE request_status_history (
    history_id SERIAL PRIMARY KEY,
    request_id INT NOT NULL REFERENCES requests(request_id) ON DELETE CASCADE,
    status VARCHAR(40) NOT NULL CHECK (
        status IN (
            'SENT',
            'UNDER_REVIEW',
            'PENDING_FINANCE',
            'IN_PROGRESS',
            'PENDING_APPROVAL',
            'READY_FOR_PICKUP',
            'APPROVED',
            'COMPLETED',
            'REJECTED'
        ) 
		), 
    approval_type VARCHAR(50),   -- اختياري: يوضح نوع الموافقة/الرفض إن وُجد (مالي، إداري...)
    changed_by INT NOT NULL REFERENCES users(user_id) ON DELETE RESTRICT,
    assigned_to INT REFERENCES users(user_id) ON DELETE SET NULL,
    notes TEXT,                  -- للملاحظات أو سبب الرفض
    changed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. جدول التدقيق المالي والرسوم (للموازي أو الخدمات المأجورة كالاعتراض)
CREATE TABLE financial_checks (
    check_id SERIAL PRIMARY KEY,
    request_id INT NOT NULL REFERENCES requests(request_id) ON DELETE CASCADE,
    checked_by INT NOT NULL REFERENCES users(user_id) ON DELETE RESTRICT,
    financial_status VARCHAR(30) NOT NULL CHECK (
        financial_status IN ('PENDING', 'PAID', 'EXEMPT', 'REJECTED')
    ),
    notes TEXT,
    checked_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. جدول الإشعارات
CREATE TABLE notifications (
    notification_id SERIAL PRIMARY KEY,
    user_id INT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    request_id INT NOT NULL REFERENCES requests(request_id) ON DELETE CASCADE,
    title VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

