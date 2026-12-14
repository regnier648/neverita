
CREATE DATABASE IF NOT EXISTS base01
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE base01;



CREATE TABLE IF NOT EXISTS personal (
  codigo    INT AUTO_INCREMENT PRIMARY KEY,
  nombre    VARCHAR(100) NOT NULL,
  edad      INT NOT NULL,
  ciudad    VARCHAR(100) NOT NULL,
  telefono  VARCHAR(20) NOT NULL,
  sexo      VARCHAR(10) NOT NULL,
  email     VARCHAR(100) NOT NULL,
  fechanac  DATE NOT NULL,
  salario   DECIMAL(10, 2) NOT NULL,
  profesion VARCHAR(100) NOT NULL
);


ALTER USER 'root'@'localhost' IDENTIFIED VIA mysql_native_password USING PASSWORD('');
FLUSH PRIVILEGES;
