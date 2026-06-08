-- Intro-web schema (MySQL). Naming follows the t_* + audit-field convention.
-- Run once to create the database objects.

CREATE DATABASE IF NOT EXISTS introweb
  DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE introweb;

-- ---------------------------------------------------------------------------
-- t_project : portfolio projects (bilingual)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS t_project (
  seq          BIGINT       NOT NULL AUTO_INCREMENT,
  slug         VARCHAR(120) NOT NULL,
  featured     TINYINT(1)   NOT NULL DEFAULT 0,
  sort_order   INT          NOT NULL DEFAULT 0,

  title_en     VARCHAR(200) NOT NULL,
  title_mn     VARCHAR(200) NULL,
  summary_en   VARCHAR(500) NULL,
  summary_mn   VARCHAR(500) NULL,
  body_en      TEXT         NULL,
  body_mn      TEXT         NULL,

  url          VARCHAR(300) NULL,
  repo_url     VARCHAR(300) NULL,
  thumbnail    VARCHAR(300) NULL,
  domain       VARCHAR(50)  NULL,        -- finance / e-commerce / enterprise / messaging ...
  stack        VARCHAR(400) NULL,        -- comma-separated: "Next.js,Spring Boot,MySQL"
  project_year INT          NULL,

  created_at   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  created_by   VARCHAR(100) NULL,
  modified_at  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  modified_by  VARCHAR(100) NULL,
  del_yn       CHAR(1)      NOT NULL DEFAULT 'N',

  PRIMARY KEY (seq),
  UNIQUE KEY uk_project_slug (slug),
  KEY ix_project_list (del_yn, featured, sort_order),
  KEY ix_project_domain (domain)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- t_service : services offered (bilingual)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS t_service (
  seq          BIGINT       NOT NULL AUTO_INCREMENT,
  sort_order   INT          NOT NULL DEFAULT 0,
  icon         VARCHAR(50)  NULL,
  title_en     VARCHAR(150) NOT NULL,
  title_mn     VARCHAR(150) NULL,
  desc_en      VARCHAR(600) NULL,
  desc_mn      VARCHAR(600) NULL,

  created_at   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  created_by   VARCHAR(100) NULL,
  modified_at  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  modified_by  VARCHAR(100) NULL,
  del_yn       CHAR(1)      NOT NULL DEFAULT 'N',

  PRIMARY KEY (seq),
  KEY ix_service_list (del_yn, sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- t_contact : contact-form submissions (leads)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS t_contact (
  seq          BIGINT       NOT NULL AUTO_INCREMENT,
  name         VARCHAR(100) NOT NULL,
  email        VARCHAR(150) NOT NULL,
  company      VARCHAR(150) NULL,
  budget       VARCHAR(50)  NULL,
  message      TEXT         NOT NULL,
  locale       VARCHAR(10)  NOT NULL DEFAULT 'en',
  read_yn      CHAR(1)      NOT NULL DEFAULT 'N',

  created_at   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  created_by   VARCHAR(150) NULL,
  modified_at  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  modified_by  VARCHAR(150) NULL,
  del_yn       CHAR(1)      NOT NULL DEFAULT 'N',

  PRIMARY KEY (seq),
  KEY ix_contact_inbox (del_yn, read_yn, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- t_admin_user : admin login
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS t_admin_user (
  seq           BIGINT       NOT NULL AUTO_INCREMENT,
  username      VARCHAR(50)  NOT NULL,
  password_hash VARCHAR(100) NOT NULL,   -- BCrypt
  display_name  VARCHAR(100) NULL,

  created_at    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  created_by    VARCHAR(100) NULL,
  modified_at   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  modified_by   VARCHAR(100) NULL,
  del_yn        CHAR(1)      NOT NULL DEFAULT 'N',

  PRIMARY KEY (seq),
  UNIQUE KEY uk_admin_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seed admin (username: admin / password: password)  <-- placeholder, well-known BCrypt hash.
-- CHANGE THIS before production: generate a new hash with AuthService.hash("yourpass").
INSERT INTO t_admin_user (username, password_hash, display_name, created_by, modified_by)
VALUES ('admin', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'Amgaa', 'system', 'system')
ON DUPLICATE KEY UPDATE username = username;
