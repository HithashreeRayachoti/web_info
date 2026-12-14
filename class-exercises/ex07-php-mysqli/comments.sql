-- ISTE 240 Exercise 07, Part 1

CREATE TABLE comments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  `from` VARCHAR(30),
  message MEDIUMTEXT,
  `date` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO comments (`from`, message) VALUES
  ('Hitha', 'Hi, I am hungry'),
  ('Mia', 'I like pancakes'),
  ('Gauri', 'I am feeling coffee'),
  ('Shrreya', 'Hi Hungry, I am Shreya');
