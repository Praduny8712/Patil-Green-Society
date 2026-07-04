package com.patilgreen.society.config;

import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

@Component
public class DatabaseMigration {

    private final JdbcTemplate jdbcTemplate;

    public DatabaseMigration(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @EventListener(ApplicationReadyEvent.class)
    public void migrate() {
        runAlter("ALTER TABLE maintenance_bills ADD COLUMN bill_month VARCHAR(20)");
        runAlter("ALTER TABLE maintenance_bills ADD COLUMN payment_method VARCHAR(50)");
        runAlter("ALTER TABLE maintenance_bills ADD COLUMN paid_at DATETIME");
        runAlter("ALTER TABLE maintenance_bills ADD COLUMN transaction_ref VARCHAR(100)");
        runAlter("ALTER TABLE flat_owners ADD COLUMN monthly_maintenance_amount DECIMAL(19,2)");

        runAlter("""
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
            )""");

        runAlter("""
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
            )""");

        runAlter("""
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
            )""");

        try {
            jdbcTemplate.update(
                    "UPDATE maintenance_bills SET bill_month = DATE_FORMAT(due_date, '%Y-%m') WHERE bill_month IS NULL"
            );
        } catch (Exception ignored) {
        }
    }

    private void runAlter(String sql) {
        try {
            jdbcTemplate.execute(sql);
        } catch (Exception ignored) {
        }
    }
}
