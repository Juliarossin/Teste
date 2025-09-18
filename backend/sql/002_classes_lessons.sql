-- sql/002_classes_lessons.sql

CREATE TABLE IF NOT EXISTS classrooms (
  id    BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  code  VARCHAR(50) NOT NULL UNIQUE,
  name  VARCHAR(100) NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS enrollments (
  classroom_id BIGINT UNSIGNED NOT NULL,
  user_id      BIGINT UNSIGNED NOT NULL,
  PRIMARY KEY (classroom_id, user_id),
  CONSTRAINT fk_enroll_class FOREIGN KEY (classroom_id) REFERENCES classrooms(id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_enroll_user  FOREIGN KEY (user_id) REFERENCES users(id)      ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS lessons (
  id            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  classroom_id  BIGINT UNSIGNED NOT NULL,
  date          DATE NOT NULL,
  start_time    TIME NULL,
  end_time      TIME NULL,
  PRIMARY KEY (id),
  KEY idx_class_date (classroom_id, date),
  CONSTRAINT fk_lessons_class FOREIGN KEY (classroom_id) REFERENCES classrooms(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS attendance_presence (
  lesson_id      BIGINT UNSIGNED NOT NULL,
  user_id        BIGINT UNSIGNED NOT NULL,
  first_seen_at  DATETIME NOT NULL,
  last_seen_at   DATETIME NOT NULL,
  confidence_avg FLOAT NULL,
  hits           INT NOT NULL DEFAULT 1,
  PRIMARY KEY (lesson_id, user_id),
  KEY idx_user (user_id),
  CONSTRAINT fk_presence_lesson FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_presence_user   FOREIGN KEY (user_id)   REFERENCES users(id)   ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
