
CREATE DATABASE quickserve;

USE quickserve;

CREATE TABLE bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    service VARCHAR(50) NOT NULL,
    booking_date DATE NOT NULL,
    address TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO bookings
(name, email, service, booking_date, address)
VALUES
(
    'Harshini',
    'user@example.com',
    'cleaning',
    '2026-12-30',
    'Sample Address'
);

SELECT * FROM bookings;
