-- sql/001_create_attendance.sql
CREATE TABLE IF NOT EXISTS attendance_logs (
  id            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id       BIGINT UNSIGNED NOT NULL,
  captured_at   DATETIME NOT NULL,
  confidence    FLOAT NULL,
  device_label  VARCHAR(100) NULL,
  PRIMARY KEY (id),
  KEY idx_user_time (user_id, captured_at),
  CONSTRAINT fk_attendance_user FOREIGN KEY (user_id)
    REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
