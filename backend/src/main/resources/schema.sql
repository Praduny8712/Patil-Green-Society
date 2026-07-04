CREATE TABLE IF NOT EXISTS admins (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255),
    created_at DATETIME
);

CREATE TABLE IF NOT EXISTS flat_owners (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    flat_number VARCHAR(255) NOT NULL UNIQUE,
    owner_name VARCHAR(255) NOT NULL,
    mobile VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE,
    password VARCHAR(255) NOT NULL,
    login_id VARCHAR(255) NOT NULL UNIQUE,
    flat_type VARCHAR(255),
    address TEXT,
    number_of_people INT,
    profile_photo VARCHAR(255),
    monthly_maintenance_amount DECIMAL(19,2),
    created_at DATETIME
);

CREATE TABLE IF NOT EXISTS family_members (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    flat_owner_id BIGINT NOT NULL,
    member_name VARCHAR(255) NOT NULL,
    age INT,
    relation VARCHAR(255),
    mobile VARCHAR(255),
    FOREIGN KEY (flat_owner_id) REFERENCES flat_owners(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS maintenance_bills (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    flat_owner_id BIGINT,
    flat_number VARCHAR(255) NOT NULL,
    owner_name VARCHAR(255) NOT NULL,
    amount DECIMAL(19,2) NOT NULL,
    due_date DATE NOT NULL,
    payment_status VARCHAR(50) NOT NULL,
    bill_month VARCHAR(20),
    payment_method VARCHAR(50),
    paid_at DATETIME,
    transaction_ref VARCHAR(100),
    created_at DATETIME,
    FOREIGN KEY (flat_owner_id) REFERENCES flat_owners(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS events (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    event_name VARCHAR(255) NOT NULL,
    date DATE NOT NULL,
    time TIME NOT NULL,
    location VARCHAR(255),
    description TEXT,
    event_image VARCHAR(255),
    created_at DATETIME
);

CREATE TABLE IF NOT EXISTS meetings (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    date DATE NOT NULL,
    time TIME NOT NULL,
    location VARCHAR(255),
    agenda TEXT,
    description TEXT,
    created_at DATETIME
);

CREATE TABLE IF NOT EXISTS complaints (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    flat_owner_id BIGINT NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    status VARCHAR(50) NOT NULL,
    admin_remarks TEXT,
    created_at DATETIME,
    updated_at DATETIME,
    FOREIGN KEY (flat_owner_id) REFERENCES flat_owners(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS notices (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    notice_type VARCHAR(50) NOT NULL,
    created_at DATETIME
);

CREATE TABLE IF NOT EXISTS guards (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    mobile VARCHAR(255) NOT NULL,
    password VARCHAR(255) NOT NULL,
    login_id VARCHAR(255) NOT NULL UNIQUE,
    photo VARCHAR(255),
    address TEXT,
    monthly_salary DECIMAL(19,2),
    created_at DATETIME
);

CREATE TABLE IF NOT EXISTS gate_passes (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    flat_owner_id BIGINT NOT NULL,
    guard_id BIGINT NOT NULL,
    guest_name VARCHAR(255) NOT NULL,
    guest_mobile VARCHAR(255),
    note TEXT,
    guest_photo VARCHAR(255),
    in_time DATETIME,
    out_time DATETIME,
    status VARCHAR(50) NOT NULL,
    owner_approved_at DATETIME,
    created_at DATETIME,
    FOREIGN KEY (flat_owner_id) REFERENCES flat_owners(id),
    FOREIGN KEY (guard_id) REFERENCES guards(id)
);

CREATE TABLE IF NOT EXISTS guard_salary_bills (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    guard_id BIGINT NOT NULL,
    amount DECIMAL(19,2) NOT NULL,
    bill_month VARCHAR(20),
    due_date DATE NOT NULL,
    payment_status VARCHAR(50) NOT NULL,
    payment_method VARCHAR(50),
    paid_at DATETIME,
    created_at DATETIME,
    FOREIGN KEY (guard_id) REFERENCES guards(id)
);
