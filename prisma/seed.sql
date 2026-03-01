-- Active: 1767112952723@@127.0.0.1@5432@postgres@public
CREATE USER olym_user WITH PASSWORD 'StrongPassword123';


CREATE DATABASE olym_db;

CREATE DATABASE olym_db OWNER olym_user;

GRANT ALL PRIVILEGES ON DATABASE olym_db TO olym_user;

ALTER USER olym_user CREATEDB;
