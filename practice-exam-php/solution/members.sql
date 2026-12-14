-- Part A2 answer: run in Adminer > SQL command
CREATE TABLE members (
  id INT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(30) NOT NULL,
  last_name VARCHAR(30) NOT NULL,
  email VARCHAR(60) NOT NULL,
  `year` TINYINT NOT NULL,
  club_id INT NOT NULL,
  joined TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Part A3 answer
INSERT INTO members (first_name, last_name, email, `year`, club_id) VALUES
  ('Hitha', 'Rayachoti', 'hr7514@rit.edu', 2, 1),
  ('Mia', 'Chen', 'mc1234@rit.edu', 3, 1);
